(() => {
  const CONFIG = window.SITE_CONFIG || {
    year: 2026,
    names: 'Ульяна и Женя',
    strictOrder: true,
    showDemoWhenEmpty: true,
    greetingBubble: { who: 'zhenya', text: 'Уль, пошли? Я тут наш 2026 собрал!' },
    arrivalPhrases: {},
    walkDialogues: {},
    lockedPhrases: [{ who: 'zhenya', text: 'Не спеши, всё по порядку!' }],
    idlePhrases: [{ who: 'ulyana', text: 'Жми кнопку снизу, пошли дальше!' }],
    monthSubtitles: {},
    bgMusicVolume: 0.42,
    bgMusicDuckVolume: 0.08,
    autoStartMusicOnFinale: true,
    heartMaxCardsDesktop: 34,
    heartMaxCardsMobile: 24,
    finalTitle: 'Спасибо за этот год',
    finalSubtitle: 'Ульяна и Женя • 2026',
    finalCenterText: '12 месяцев рядом',
    finalLetterTitle: 'Для Ульяны',
    finalLetterBody: 'Спасибо за этот год рядом!',
    finalLetterSign: 'Твой Женя',
    captions: {}
  };
  const YEAR = CONFIG.year || 2026;
  const URL_PARAMS = new URLSearchParams(window.location.search || '');
  const GIFT_MODE = Boolean(CONFIG.giftMode) && URL_PARAMS.get('dev') !== '1';
  if (GIFT_MODE) document.body.classList.add('gift-mode');
  const BDAY_MONTH = CONFIG.birthdayMonth || 5;
  const BDAY_DAY = CONFIG.birthdayDay || 15;
  const STRICT_ORDER = CONFIG.strictOrder !== false;
  const BG_VOL = typeof CONFIG.bgMusicVolume === 'number' ? Math.max(0.05, Math.min(1, CONFIG.bgMusicVolume)) : 0.40;
  const BG_DUCK_VOL = typeof CONFIG.bgMusicDuckVolume === 'number' ? Math.max(0, Math.min(BG_VOL, CONFIG.bgMusicDuckVolume)) : 0.08;
  const FINAL_VOL = typeof CONFIG.finalMusicVolume === 'number' ? Math.max(0.05, Math.min(1, CONFIG.finalMusicVolume)) : 0.52;
  const FINAL_START_SEC = typeof CONFIG.finalMusicStartSec === 'number' ? Math.max(0, CONFIG.finalMusicStartSec) : 0;

  const MONTHS = [
    { id: 1, shortName: 'ЯНВ', name: 'Январь', gen: 'января', folder: '01' },
    { id: 2, shortName: 'ФЕВ', name: 'Февраль', gen: 'февраля', folder: '02' },
    { id: 3, shortName: 'МАР', name: 'Март', gen: 'марта', folder: '03' },
    { id: 4, shortName: 'АПР', name: 'Апрель', gen: 'апреля', folder: '04' },
    { id: 5, shortName: 'МАЙ', name: 'Май', gen: 'мая', folder: '05' },
    { id: 6, shortName: 'ИЮН', name: 'Июнь', gen: 'июня', folder: '06' },
    { id: 7, shortName: 'ИЮЛ', name: 'Июль', gen: 'июля', folder: '07' },
    { id: 8, shortName: 'АВГ', name: 'Август', gen: 'августа', folder: '08' },
    { id: 9, shortName: 'СЕН', name: 'Сентябрь', gen: 'сентября', folder: '09' },
    { id: 10, shortName: 'ОКТ', name: 'Октябрь', gen: 'октября', folder: '10' },
    { id: 11, shortName: 'НОЯ', name: 'Ноябрь', gen: 'ноября', folder: '11' },
    { id: 12, shortName: 'ДЕК', name: 'Декабрь', gen: 'декабря', folder: '12' }
  ];

  const WEEKDAYS_FULL = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

  const STICKER_SVGS = [
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 8" shape-rendering="crispEdges"><rect x="1" y="0" width="2" height="1" fill="#18141c"/><rect x="6" y="0" width="2" height="1" fill="#18141c"/><rect x="0" y="1" width="4" height="3" fill="#18141c"/><rect x="5" y="1" width="4" height="3" fill="#18141c"/><rect x="1" y="4" width="7" height="2" fill="#18141c"/><rect x="2" y="6" width="5" height="1" fill="#18141c"/><rect x="3" y="7" width="3" height="1" fill="#18141c"/><rect x="1" y="1" width="2" height="2" fill="#ff5470"/><rect x="6" y="1" width="2" height="2" fill="#e63758"/><rect x="2" y="2" width="5" height="2" fill="#e63758"/><rect x="3" y="4" width="3" height="2" fill="#e63758"/><rect x="4" y="6" width="1" height="1" fill="#e63758"/><rect x="1" y="1" width="1" height="1" fill="#ffc4d0"/></svg>`),
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><rect x="4" y="0" width="1" height="9" fill="#ffcb3c"/><rect x="0" y="4" width="9" height="1" fill="#ffcb3c"/><rect x="2" y="2" width="5" height="5" fill="#ffcb3c"/><rect x="3" y="3" width="3" height="3" fill="#fff4a8"/><rect x="4" y="4" width="1" height="1" fill="#ffffff"/></svg>`),
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><rect x="4" y="0" width="1" height="9" fill="#5cc2f2"/><rect x="0" y="4" width="9" height="1" fill="#5cc2f2"/><rect x="2" y="2" width="1" height="1" fill="#5cc2f2"/><rect x="6" y="2" width="1" height="1" fill="#5cc2f2"/><rect x="2" y="6" width="1" height="1" fill="#5cc2f2"/><rect x="6" y="6" width="1" height="1" fill="#5cc2f2"/><rect x="3" y="3" width="3" height="3" fill="#c7eeff"/><rect x="4" y="4" width="1" height="1" fill="#ffffff"/></svg>`),
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 6" shape-rendering="crispEdges"><rect x="0" y="1" width="9" height="4" fill="#18141c"/><rect x="1" y="2" width="2" height="2" fill="#ff85a2"/><rect x="6" y="2" width="2" height="2" fill="#ff85a2"/><rect x="4" y="2" width="1" height="2" fill="#ffd44d"/><rect x="2" y="1" width="1" height="1" fill="#ffc4d6"/><rect x="6" y="1" width="1" height="1" fill="#ffc4d6"/></svg>`)
  ];

  // Горизонтальный мир слева направо (единый для ПК и мобилы)
  const STATION_GAP = 240;
  const START_X = 48;
  const FIRST_STATION_X = 264;
  const WORLD_W = FIRST_STATION_X + 12 * STATION_GAP + 250;

  const VISITED_KEY = 'uj_2026_visited_v3';
  const VIEWED_DAYS_KEY = 'uj_2026_viewed_days_v1';

  const mapCanvas = document.getElementById('map-canvas');
  const mapCtx = mapCanvas.getContext('2d');
  const bufCanvas = document.createElement('canvas');
  const bufCtx = bufCanvas.getContext('2d');

  const pwaOverlay = document.getElementById('pwa-overlay');
  const pwaStep1Text = document.getElementById('pwa-step1-text');
  const pwaArrowHint = document.getElementById('pwa-arrow-hint');
  const pwaSkipBtn = document.getElementById('pwa-skip-btn');
  const roadProgressNum = document.getElementById('road-progress-num');

  const introOverlay = document.getElementById('intro-overlay');
  const introTitleEl = document.getElementById('intro-title');
  const introSubEl = document.getElementById('intro-sub');
  const introOpenBtn = document.getElementById('intro-open-btn');
  const introMuteBtn = document.getElementById('intro-mute-btn');

  const zoneBanner = document.getElementById('zone-banner');
  const zoneBannerIcon = document.getElementById('zone-banner-icon');
  const zoneBannerText = document.getElementById('zone-banner-text');
  const roadMiniDots = document.getElementById('road-mini-dots');
  const notebookPage = document.getElementById('notebook-page');

  const musicBtn = document.getElementById('music-btn');
  const sfxBtn = document.getElementById('sfx-btn');
  const sfxBtnIcon = document.getElementById('sfx-btn-icon');
  const localFolderInput = document.getElementById('local-folder');
  const exportManifestBtn = document.getElementById('export-manifest-btn');
  const resetBtn = document.getElementById('reset-btn');
  const ctaBtn = document.getElementById('cta-btn');
  const ctaIcon = document.getElementById('cta-icon');
  const ctaText = document.getElementById('cta-text');
  const repoStatus = document.getElementById('repo-status');
  const toastEl = document.getElementById('toast');

  const monthModal = document.getElementById('month-modal');
  const closeMonthBtn = document.getElementById('close-month');
  const backToMapBtn = document.getElementById('back-to-map-btn');
  const monthTitle = document.getElementById('month-title');
  const monthSubtitle = document.getElementById('month-subtitle');
  const calendarGrid = document.getElementById('calendar-grid');
  const monthEmptyBar = document.getElementById('month-empty-bar');
  const monthFolderHint = document.getElementById('month-folder-hint');
  const monthDemoBar = document.getElementById('month-demo-bar');
  const monthDemoFolder = document.getElementById('month-demo-folder');
  const monthViewedLabel = document.getElementById('month-viewed-label');

  const voiceBox = document.getElementById('voice-box');
  const voicePlayBtn = document.getElementById('voice-play');
  const voicePlayIcon = document.getElementById('voice-play-icon');
  const voiceWave = document.getElementById('voice-wave');
  const voiceTime = document.getElementById('voice-time');
  const voiceAudio = document.getElementById('voice-audio');
  const voiceEmptyHint = document.getElementById('voice-empty-hint');
  const voiceFolderHint = document.getElementById('voice-folder-hint');

  const polaroidModal = document.getElementById('polaroid-modal');
  const polaroidCard = document.getElementById('polaroid-card');
  const closePolaroidBtn = document.getElementById('close-polaroid');
  const polFrame = document.getElementById('pol-frame');
  const polImg = document.getElementById('pol-img');
  const polVideo = document.getElementById('pol-video');
  const polPrev = document.getElementById('pol-prev');
  const polNext = document.getElementById('pol-next');
  const polCounter = document.getElementById('pol-counter');
  const polDots = document.getElementById('pol-dots');
  const polCaption = document.getElementById('pol-caption');
  const polDateLine = document.getElementById('pol-date-line');
  const polDemoTag = document.getElementById('pol-demo-tag');
  const polDoodle = document.getElementById('pol-doodle');
  const polFileHint = document.getElementById('pol-file-hint');
  const polBdayRibbon = document.getElementById('pol-bday-ribbon');
  const polBdayNote = document.getElementById('pol-bday-note');
  const polaroidFxCanvas = document.getElementById('polaroid-fx-canvas');
  const polaroidFxCtx = polaroidFxCanvas.getContext('2d');

  const finalLockModal = document.getElementById('final-lock-modal');
  const closeFinalLockBtn = document.getElementById('close-final-lock');
  const lockDesc = document.getElementById('lock-desc');
  const lockPhotosCount = document.getElementById('lock-photos-count');
  const lockVoicesCount = document.getElementById('lock-voices-count');
  const lockMonthsCount = document.getElementById('lock-months-count');
  const lockBgStatus = document.getElementById('lock-bg-status');
  const lockContinueBtn = document.getElementById('lock-continue-btn');
  const lockOpenAnywayBtn = document.getElementById('lock-open-anyway-btn');

  const finalModal = document.getElementById('final-modal');
  const finalFxCanvas = document.getElementById('final-fx-canvas');
  const finalFxCtx = finalFxCanvas.getContext('2d');
  const closeFinalBtn = document.getElementById('close-final');
  const finalTitleEl = document.getElementById('final-title');
  const finalSubtitleEl = document.getElementById('final-subtitle');
  const finalDemoNote = document.getElementById('final-demo-note');
  const heartStage = document.getElementById('heart-stage');
  const heartCardsLayer = document.getElementById('heart-cards-layer');
  const heartCenterMain = document.getElementById('heart-center-main');
  const heartCenterSub = document.getElementById('heart-center-sub');
  const heartEmptyBox = document.getElementById('heart-empty-box');
  const openLetterBtn = document.getElementById('open-letter-btn');
  const replayHeartBtn = document.getElementById('replay-heart-btn');
  const finalMusicBtn = document.getElementById('final-music-btn');
  const finalBackBtn = document.getElementById('final-back-btn');

  const letterModal = document.getElementById('letter-modal');
  const closeLetterBtn = document.getElementById('close-letter');
  const letterTitleEl = document.getElementById('letter-title');
  const letterBodyEl = document.getElementById('letter-body');
  const letterSignEl = document.getElementById('letter-sign');
  const letterOkBtn = document.getElementById('letter-ok');

  const bgAudio = document.getElementById('bg-audio');
  const finalAudio = document.getElementById('final-audio');

  introTitleEl.textContent = CONFIG.introTitle || 'Для Ульяны';
  introSubEl.textContent = CONFIG.introSubtitle || 'От Жени • 12 месяцев рядом в одной маленькой игре';
  finalTitleEl.textContent = CONFIG.finalTitle || 'Спасибо за этот год';
  finalSubtitleEl.textContent = CONFIG.finalSubtitle || `${CONFIG.names || 'Ульяна и Женя'} • ${YEAR}`;
  heartCenterMain.textContent = CONFIG.finalCenterText || '12 месяцев рядом';
  letterTitleEl.textContent = CONFIG.finalLetterTitle || 'Для Ульяны';
  letterBodyEl.textContent = CONFIG.finalLetterBody || 'Спасибо за этот год рядом!';
  letterSignEl.textContent = CONFIG.finalLetterSign || `Твой Женя • ${YEAR}`;

  function safeLoadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }
  function safeSaveSet(key, setObj) {
    try { localStorage.setItem(key, JSON.stringify([...setObj])); } catch (_) {}
  }

  let visited = safeLoadSet(VISITED_KEY);
  let viewedDays = safeLoadSet(VIEWED_DAYS_KEY);

  let mediaStore = null;
  let openMonthIdx = -1;
  let activeDayItems = [];
  let activeSlideIdx = 0;

  let bufW = 440;
  let bufH = 260;
  let horizonY = 76;
  let roadBaseY = 176;
  let isMobile = false;

  let nodes = [];
  let pathSamples = [];
  let props = [];
  let bridgePos = { x: 730, y: 176 };

  let currentNodeIdx = -1;
  let pathPos = 0;
  let targetPos = 0;
  let walkStartPos = 0;
  let pendingNodeIdx = null;
  let facingDir = 1;
  let walkStep4 = 0;
  let walkAnimTs = 0;
  let hoveredIdx = -1;

  let camX = 0;
  let manualCamOffset = 0;
  let isDraggingCam = false;
  let dragMoved = false;
  let dragStartClientX = 0;
  let dragStartCamX = 0;

  const greet = CONFIG.greetingBubble || { who: 'zhenya', text: 'Уль, пошли? Я тут наш 2026 собрал!' };
  let activeBubble = typeof greet === 'string'
    ? { who: 'zhenya', text: greet, shown: 0, startTs: 0, holdMs: 0, lastBlipChar: 0 }
    : { who: greet.who || 'zhenya', text: greet.text || '', shown: 0, startTs: 0, holdMs: 0, lastBlipChar: 0 };
  const ua = navigator.userAgent || '';
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isIOSChrome = /CriOS/i.test(ua);
  const isStandalone = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  const forcePwaPreview = URL_PARAMS.get('pwa') === '1';
  let pwaActive = forcePwaPreview || (CONFIG.promptAddToHomeScreenOnIOS !== false && isIOS && !isStandalone);
  let introActive = CONFIG.showIntroEnvelope !== false;
  let hoveredProp = null;
  let lastBannerZone = -1;
  let zoneBannerTimer = null;
  let walkScript = [];
  let walkScriptShown = new Set();
  let walkStartTs = 0;
  let walkPlannedDurationSec = 6.2;
  let arrivalWaitUntil = 0;
  let lastActionTs = performance.now();
  let idlePhraseCursor = 0;
  let lockedPhraseCursor = 0;
  let nolyaPhraseCursor = 0;

  let zhenyaSlipUntil = 0;
  let fallingSnowClump = null;
  let specialStar = null;
  let roadRunner = null;
  let petalBurstUntil = 0;
  let lastAmbientEventTs = 0;

  const footprints = [];
  const snowPuffs = [];
  const hearts = [];
  const sparkles = [];
  const campfireEmbers = [];
  const windWisps = [];
  const hdFlakes = [];
  const smokePuffs = [];
  let chestFlash = { x: 0, y: 0, life: 0 };
  let lastSmokeTs = 0;
  let lastFootTs = 0;
  let lastEmberTs = 0;
  let lastWispTs = 0;

  const WAVE_BARS = 34;
  let isDemoVoiceMode = false;
  let demoPlaying = false;
  let demoElapsed = 0;
  const DEMO_DURATION = 14;
  let demoTimer = null;
  let sharedAudioCtx = null;
  let chimeStep = 0;
  let chimeInterval = null;

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2600);
  }

  function getAudioCtx() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!sharedAudioCtx) sharedAudioCtx = new AC();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume();
      return sharedAudioCtx;
    } catch (_) {
      return null;
    }
  }

  // Уютные 8-битные звуки (Web Audio SFX)
  const Sfx = (() => {
    let enabled = CONFIG.sfxEnabled !== false;
    let lastBlipTs = 0;

    function updateBtn() {
      sfxBtn.classList.toggle('is-sfx-on', enabled);
      sfxBtn.setAttribute('aria-pressed', String(enabled));
      sfxBtnIcon.textContent = enabled ? '♪' : '✕';
    }

    function tone(freq, type, dur, vol, delay = 0, slideTo = null) {
      if (!enabled || introActive || pwaActive) return;
      const ac = getAudioCtx();
      if (!ac) return;
      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0006, t0 + dur);
      osc.connect(g);
      g.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    function openEnvelope() {
      if (!enabled) return;
      const ac = getAudioCtx();
      if (!ac) return;
      [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
        const t0 = ac.currentTime + i * 0.065;
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.065, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0006, t0 + 0.36);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + 0.38);
      });
    }

    function stepSnow() {
      if (!enabled || introActive || pwaActive) return;
      const ac = getAudioCtx();
      if (!ac) return;
      const len = Math.floor(ac.sampleRate * 0.035);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      const flt = ac.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = 1100 + Math.random() * 500;
      flt.Q.value = 1.4;
      const g = ac.createGain();
      g.gain.value = 0.032;
      src.connect(flt);
      flt.connect(g);
      g.connect(ac.destination);
      src.start();
    }

    function voiceBlip(who) {
      if (!enabled || introActive || pwaActive) return;
      const now = performance.now();
      if (now - lastBlipTs < 52) return;
      lastBlipTs = now;
      const base = who === 'ulyana' ? 430 : 275;
      const freq = base + (Math.random() - 0.5) * 60;
      tone(freq, 'triangle', 0.045, 0.028);
    }

    function chestOpen() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 'triangle', 0.22, 0.055, i * 0.055));
    }

    function polaroidSnap() {
      tone(680, 'triangle', 0.04, 0.045, 0, 260);
      tone(980, 'sine', 0.06, 0.03, 0.03);
    }

    function birthdayChime() {
      const notes = [523.25, 523.25, 587.33, 523.25, 698.46, 659.25];
      const times = [0, 0.14, 0.28, 0.46, 0.64, 0.84];
      notes.forEach((f, i) => tone(f, 'triangle', 0.34, 0.06, times[i]));
    }

    function catMeow() {
      tone(620, 'triangle', 0.14, 0.055, 0, 860);
      tone(840, 'triangle', 0.22, 0.05, 0.12, 480);
    }

    function catSass() {
      tone(490, 'sawtooth', 0.10, 0.025, 0, 360);
      tone(380, 'triangle', 0.16, 0.04, 0.09, 290);
    }

    function boing() {
      tone(220, 'sine', 0.22, 0.06, 0, 520);
    }

    function bell() {
      tone(880, 'sine', 0.26, 0.05, 0);
      tone(1318.5, 'sine', 0.32, 0.045, 0.07);
    }

    function firePop() {
      tone(190, 'triangle', 0.08, 0.055, 0, 420);
      tone(320, 'sine', 0.11, 0.035, 0.06, 150);
    }

    function spook() {
      tone(440, 'triangle', 0.14, 0.05, 0, 311);
      tone(311, 'triangle', 0.22, 0.045, 0.11, 240);
    }

    function twinkle() {
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) => tone(f, 'sine', 0.22, 0.042, i * 0.05));
    }

    function lockedBump() {
      tone(180, 'square', 0.07, 0.028, 0, 140);
      tone(145, 'square', 0.08, 0.024, 0.08, 120);
    }

    function toggle() {
      enabled = !enabled;
      updateBtn();
      if (enabled) bell();
      showToast(enabled ? 'Звуки игры включены' : 'Звуки игры выключены');
    }

    updateBtn();
    return {
      toggle,
      openEnvelope,
      stepSnow,
      voiceBlip,
      chestOpen,
      polaroidSnap,
      birthdayChime,
      catMeow,
      catSass,
      boing,
      bell,
      firePop,
      spook,
      twinkle,
      lockedBump
    };
  })();

  sfxBtn.addEventListener('click', () => Sfx.toggle());

  // Фоновая музыка с автоприглушением
  const BgMusic = (() => {
    let wantPlaying = false;
    let userMuted = false;
    let hasBgTrack = false;
    let hasFinalTrack = false;
    let inFinale = false;
    let isDucked = false;
    const activeFades = new Map();
    let synthMaster = null;
    let synthTimer = null;
    let step = 0;

    const MELODY = [
      659.25, 0, 783.99, 659.25, 587.33, 523.25, 0, 587.33,
      659.25, 0, 880.00, 783.99, 659.25, 0, 587.33, 0,
      523.25, 0, 659.25, 587.33, 523.25, 440.00, 0, 523.25,
      587.33, 0, 493.88, 392.00, 523.25, 0, 0, 0
    ];
    const BASS = [174.61, 174.61, 196.00, 196.00, 146.83, 146.83, 130.81, 130.81];

    function useFinalNow() {
      return inFinale && hasFinalTrack && Boolean(finalAudio.getAttribute('src'));
    }

    function updateUi() {
      musicBtn.classList.toggle('is-playing', wantPlaying);
      musicBtn.classList.toggle('is-ducked', wantPlaying && isDucked);
      musicBtn.setAttribute('aria-pressed', String(wantPlaying));
      finalMusicBtn.classList.toggle('is-playing', wantPlaying);
      finalMusicBtn.setAttribute('aria-pressed', String(wantPlaying));
      finalMusicBtn.textContent = wantPlaying ? (isDucked ? '♫ ТИШЕ' : '♫ ПАУЗА') : '♫ МУЗЫКА';
    }

    function cancelFade(el) {
      const id = activeFades.get(el);
      if (id) {
        cancelAnimationFrame(id);
        activeFades.delete(el);
      }
    }

    function fadeEl(el, targetVol, durationMs = 420, onDone = null) {
      cancelFade(el);
      const startVol = Number.isFinite(el.volume) ? el.volume : 0;
      const clamped = Math.max(0, Math.min(1, targetVol));
      if (durationMs <= 0 || Math.abs(clamped - startVol) < 0.005) {
        el.volume = clamped;
        if (onDone) onDone();
        return;
      }
      const startTime = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        el.volume = startVol + (clamped - startVol) * t;
        if (t < 1) {
          activeFades.set(el, requestAnimationFrame(tick));
        } else {
          activeFades.delete(el);
          if (onDone) onDone();
        }
      };
      activeFades.set(el, requestAnimationFrame(tick));
    }

    function ensureMaster() {
      const ac = getAudioCtx();
      if (!ac) return null;
      if (!synthMaster) {
        synthMaster = ac.createGain();
        synthMaster.gain.value = 0.0001;
        synthMaster.connect(ac.destination);
      }
      return { ac, master: synthMaster };
    }

    function fadeSynth(target, dur = 0.35) {
      if (!synthMaster || !sharedAudioCtx) return;
      const now = sharedAudioCtx.currentTime;
      synthMaster.gain.cancelScheduledValues(now);
      synthMaster.gain.setValueAtTime(Math.max(0.0001, synthMaster.gain.value), now);
      synthMaster.gain.exponentialRampToValueAtTime(Math.max(0.0001, target), now + dur);
    }

    function playChipTick() {
      if (!wantPlaying || hasBgTrack || useFinalNow()) return;
      const info = ensureMaster();
      if (!info) return;
      const { ac, master } = info;
      const now = ac.currentTime;

      const mel = MELODY[step % MELODY.length];
      if (mel > 0) {
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.value = mel;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.42);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.45);
      }

      if (step % 4 === 0) {
        const bf = BASS[Math.floor(step / 4) % BASS.length];
        const bOsc = ac.createOscillator();
        const bg = ac.createGain();
        bOsc.type = 'sine';
        bOsc.frequency.value = bf;
        bg.gain.setValueAtTime(0.0001, now);
        bg.gain.exponentialRampToValueAtTime(0.065, now + 0.05);
        bg.gain.exponentialRampToValueAtTime(0.0008, now + 1.35);
        bOsc.connect(bg);
        bg.connect(master);
        bOsc.start(now);
        bOsc.stop(now + 1.4);
      }
      step++;
    }

    function stopChip() {
      if (synthTimer) { clearInterval(synthTimer); synthTimer = null; }
      if (synthMaster && sharedAudioCtx) fadeSynth(0.0001, 0.35);
    }

    function startChip() {
      stopChip();
      if (!ensureMaster()) return;
      fadeSynth(isDucked ? (demoPlaying ? 0.0001 : 0.12) : 0.72, 0.45);
      playChipTick();
      synthTimer = setInterval(playChipTick, 360);
    }

    let finalUnlocked = false;
    function unlockFinal() {
      if (finalUnlocked || !hasFinalTrack || !finalAudio.getAttribute('src') || inFinale) return;
      finalUnlocked = true;
      const prevMuted = finalAudio.muted;
      finalAudio.muted = true;
      const p = finalAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          finalAudio.pause();
          try { finalAudio.currentTime = 0; } catch (_) {}
          finalAudio.muted = prevMuted;
        }).catch(() => {
          finalAudio.muted = prevMuted;
          finalUnlocked = false;
        });
      } else {
        finalAudio.muted = prevMuted;
      }
    }

    function playActive(notify = false, resetFinalTime = false) {
      if (useFinalNow()) {
        stopChip();
        if (!bgAudio.paused) {
          if (isIOS) bgAudio.pause();
          else fadeEl(bgAudio, 0, 550, () => bgAudio.pause());
        }
        if (resetFinalTime && FINAL_START_SEC > 0) {
          try { finalAudio.currentTime = FINAL_START_SEC; } catch (_) {}
        } else if (resetFinalTime) {
          try { finalAudio.currentTime = 0; } catch (_) {}
        }
        if (isDucked && isIOS) {
          finalAudio.pause();
          updateUi();
          return;
        }
        finalAudio.volume = isIOS ? 1 : 0.01;
        finalAudio.play().then(() => {
          if (!isIOS) fadeEl(finalAudio, isDucked ? BG_DUCK_VOL : FINAL_VOL, 900);
          updateUi();
          if (notify) showToast('Музыка включена');
        }).catch(() => {
          wantPlaying = false;
          updateUi();
          if (notify) showToast('Тапни ещё раз, чтобы включить');
        });
        return;
      }

      if (!finalAudio.paused) {
        if (isIOS) finalAudio.pause();
        else fadeEl(finalAudio, 0, 500, () => finalAudio.pause());
      }

      if (hasBgTrack && bgAudio.getAttribute('src')) {
        stopChip();
        if (isDucked && isIOS) {
          bgAudio.pause();
          updateUi();
          return;
        }
        bgAudio.volume = isIOS ? 1 : 0.01;
        bgAudio.play().then(() => {
          if (!isIOS) fadeEl(bgAudio, isDucked ? BG_DUCK_VOL : BG_VOL, 650);
          updateUi();
          if (notify) showToast('Музыка включена');
        }).catch(() => {
          wantPlaying = false;
          updateUi();
          if (notify) showToast('Тапни ещё раз, чтобы включить');
        });
      } else {
        bgAudio.pause();
        startChip();
        updateUi();
        if (notify) showToast('Играет 8-битная мелодия (или закинь audio/bg.mp3)');
      }
    }

    function start(notify = false) {
      wantPlaying = true;
      userMuted = false;
      unlockFinal();
      playActive(notify, false);
    }

    function stop(byUser = true) {
      wantPlaying = false;
      if (byUser) userMuted = true;
      cancelFade(bgAudio);
      cancelFade(finalAudio);
      stopChip();
      bgAudio.pause();
      finalAudio.pause();
      updateUi();
    }

    function toggle() {
      if (wantPlaying) stop(true);
      else start(true);
    }

    function bindEl(el, meta) {
      const newUrl = meta && meta.url ? meta.url : '';
      if (newUrl && el.getAttribute('data-url') === newUrl) return Boolean(newUrl);
      cancelFade(el);
      el.pause();
      el.removeAttribute('src');
      el.removeAttribute('data-url');
      if (newUrl) {
        el.src = newUrl;
        el.setAttribute('data-url', newUrl);
        el.load();
        return true;
      }
      return false;
    }

    function attachSources(bgMeta, finalMeta) {
      const wasPlaying = wantPlaying;
      hasBgTrack = bindEl(bgAudio, bgMeta);
      hasFinalTrack = bindEl(finalAudio, finalMeta);
      if (wasPlaying) playActive(false, false);
      updateUi();
    }

    function setDucked(duck) {
      isDucked = Boolean(duck);
      if (!wantPlaying) { updateUi(); return; }
      if (useFinalNow()) {
        if (isIOS) {
          if (isDucked) finalAudio.pause();
          else finalAudio.play().catch(() => {});
        } else {
          fadeEl(finalAudio, isDucked ? BG_DUCK_VOL : FINAL_VOL, isDucked ? 240 : 480);
        }
      } else if (hasBgTrack) {
        if (isIOS) {
          if (isDucked) bgAudio.pause();
          else bgAudio.play().catch(() => {});
        } else {
          fadeEl(bgAudio, isDucked ? BG_DUCK_VOL : BG_VOL, isDucked ? 240 : 480);
        }
      } else {
        fadeSynth(isDucked ? (demoPlaying ? 0.0001 : 0.12) : 0.72, 0.28);
      }
      updateUi();
    }

    function enterFinale() {
      inFinale = true;
      if (wantPlaying) {
        if (hasFinalTrack) playActive(false, true);
      } else if (CONFIG.autoStartMusicOnFinale && !userMuted) {
        wantPlaying = true;
        playActive(false, true);
      }
      updateUi();
    }

    function leaveFinale() {
      if (!inFinale) return;
      inFinale = false;
      if (wantPlaying && hasFinalTrack) {
        playActive(false, false);
      } else if (!finalAudio.paused) {
        if (isIOS) finalAudio.pause();
        else fadeEl(finalAudio, 0, 400, () => finalAudio.pause());
      }
      updateUi();
    }

    updateUi();
    return { toggle, start, unlockFinal, attachSources, setDucked, enterFinale, leaveFinale };
  })();

  function syncDucking() {
    const voiceActive = !voiceAudio.paused && !voiceAudio.ended;
    const videoActive = !polVideo.paused && !polVideo.ended && !polVideo.classList.contains('hidden');
    BgMusic.setDucked(voiceActive || demoPlaying || videoActive);
  }

  musicBtn.addEventListener('click', () => BgMusic.toggle());
  // Стартовый конверт «Для Ульяны»
  function dismissIntro(withMusic) {
    if (!introActive) return;
    introActive = false;
    Sfx.openEnvelope();
    if (withMusic) BgMusic.start(false);
    introOverlay.classList.add('is-opening');
    setTimeout(() => introOverlay.classList.add('hidden'), 560);

    const g = CONFIG.greetingBubble || { who: 'zhenya', text: 'Уль, пошли? Я тут наш 2026 собрал!' };
    showBubble(g.who || 'zhenya', typeof g === 'string' ? g : g.text, 0);
    lastActionTs = performance.now();
    triggerZoneBanner(Math.max(0, currentNodeIdx));
  }

  function dismissPwaPrompt() {
    if (!pwaActive) return;
    pwaActive = false;
    pwaOverlay.classList.add('is-closing');
    setTimeout(() => pwaOverlay.classList.add('hidden'), 360);
    if (introActive) {
      introOverlay.classList.remove('hidden');
    } else {
      const g = CONFIG.greetingBubble || { who: 'zhenya', text: 'Уль, пошли? Я тут наш 2026 собрал!' };
      showBubble(g.who || 'zhenya', typeof g === 'string' ? g : g.text, 0);
      lastActionTs = performance.now();
      triggerZoneBanner(Math.max(0, currentNodeIdx));
    }
  }

  if (pwaActive) {
    if (isIOSChrome) {
      pwaStep1Text.innerHTML = 'Нажми кнопку <strong>«Поделиться»</strong> в правом верхнем углу экрана';
      pwaArrowHint.classList.add('hidden');
    }
    pwaOverlay.classList.remove('hidden');
    introOverlay.classList.add('hidden');
    pwaSkipBtn.addEventListener('click', dismissPwaPrompt);
  }

  if (introActive) {
    introOpenBtn.addEventListener('click', () => dismissIntro(true));
    introMuteBtn.addEventListener('click', () => dismissIntro(false));
  } else {
    introOverlay.classList.add('hidden');
  }

  // Баннер смены месяца/сезона
  const ZONE_META = [
    { icon: '❄', label: 'ЯНВАРЬ • НАЧАЛО ГОДА' },
    { icon: '♥', label: 'ФЕВРАЛЬ • 14 ФЕВРАЛЯ' },
    { icon: '❄', label: 'МАРТ • ПЕРВАЯ ВЕСНА' },
    { icon: '💧', label: 'АПРЕЛЬ • ЛЕДЯНОЙ МОСТИК' },
    { icon: '🎂', label: 'МАЙ • ДЕНЬ РОЖДЕНИЯ УЛЬЯНЫ ♥', bday: true },
    { icon: '☀', label: 'ИЮНЬ • НАЧАЛО ЛЕТА' },
    { icon: '🔥', label: 'ИЮЛЬ • ВЕЧЕР У КОСТРА' },
    { icon: '🐾', label: 'АВГУСТ • ТЁПЛЫЕ ЗАКАТЫ' },
    { icon: '🍁', label: 'СЕНТЯБРЬ • ЗОЛОТАЯ ОСЕНЬ' },
    { icon: '🎃', label: 'ОКТЯБРЬ • УЮТ И ЧАЙ' },
    { icon: '❄', label: 'НОЯБРЬ • ОБНИМАШКИ В МОРОЗ' },
    { icon: '🎄', label: 'ДЕКАБРЬ • ОГНИ ГИРЛЯНД' },
    { icon: '🎁', label: 'ФИНАЛ • ГЛАВНЫЙ ПОДАРОК' }
  ];

  function triggerZoneBanner(idx) {
    if (introActive || pwaActive || idx < 0 || idx >= ZONE_META.length || idx === lastBannerZone) return;
    lastBannerZone = idx;
    const z = ZONE_META[idx];
    zoneBannerIcon.textContent = z.icon;
    zoneBannerText.textContent = z.label;
    zoneBanner.classList.toggle('is-birthday', Boolean(z.bday));
    zoneBanner.classList.add('is-visible');
    if (zoneBannerTimer) clearTimeout(zoneBannerTimer);
    zoneBannerTimer = setTimeout(() => zoneBanner.classList.remove('is-visible'), 2500);
  }

  finalMusicBtn.addEventListener('click', () => BgMusic.toggle());



  function isMonthSkipped(idx) {
    if (idx < 0 || idx >= 12) return false;
    const mNum = idx + 1;
    if (Array.isArray(CONFIG.skipMonths) && CONFIG.skipMonths.includes(mNum)) return true;
    if (!CONFIG.skipEmptyMonths || !mediaStore) return false;
    const b = mediaStore.months[mNum];
    if (!b) return false;
    const hasRealMedia = Array.isArray(b.items) && b.items.some(it => !it.isDemo);
    const hasRealVoice = Boolean(b.voice && b.voice.url && !b.voice.isDemo);
    return !hasRealMedia && !hasRealVoice;
  }

  function getActiveMonthIndices() {
    const out = [];
    for (let i = 0; i < 12; i++) {
      if (!isMonthSkipped(i)) out.push(i);
    }
    return out;
  }

  function getActiveVisitedCount() {
    let cnt = 0;
    for (let i = 0; i < 12; i++) {
      if (!isMonthSkipped(i) && visited.has(i)) cnt++;
    }
    return cnt;
  }

  function getTotalActiveMonths() {
    return getActiveMonthIndices().length;
  }

  function allActiveVisited() {
    const total = getTotalActiveMonths();
    return total > 0 && getActiveVisitedCount() >= total;
  }

  function getRoadLitLimit() {
    if (allActiveVisited()) return 12;
    let last = -1;
    for (let i = 0; i < 12; i++) {
      if (!isMonthSkipped(i) && visited.has(i)) last = i;
    }
    return last < 0 ? 0 : last;
  }

  function getNextUnvisited() {
    for (let i = 0; i < 12; i++) {
      if (isMonthSkipped(i)) continue;
      if (!visited.has(i)) return i;
    }
    return 12;
  }

  function isNodeUnlocked(idx) {
    if (isMonthSkipped(idx)) return false;
    if (!STRICT_ORDER) return true;
    const nextIdx = getNextUnvisited();
    return visited.has(idx) || idx === nextIdx;
  }

  function updateCtaButton() {
    const walking = pendingNodeIdx !== null;
    if (walking) {
      ctaIcon.textContent = '••';
      ctaText.textContent = pendingNodeIdx === 12 ? 'ИДЁМ К ФИНАЛУ...' : `ИДЁМ В ${MONTHS[pendingNodeIdx].name.toUpperCase()}...`;
      ctaBtn.classList.add('is-walking');
      ctaBtn.classList.remove('is-final');
      return;
    }

    ctaBtn.classList.remove('is-walking');
    const nextIdx = getNextUnvisited();
    if (nextIdx >= 12) {
      ctaIcon.textContent = '★';
      ctaText.textContent = 'К ФИНАЛУ!';
      ctaBtn.classList.add('is-final');
    } else if (getActiveVisitedCount() === 0) {
      ctaIcon.textContent = '▶';
      ctaText.textContent = `В ПУТЬ! ${MONTHS[nextIdx].name.toUpperCase()}`;
      ctaBtn.classList.remove('is-final');
    } else {
      ctaIcon.textContent = '►';
      ctaText.textContent = `ДАЛЬШЕ: ${MONTHS[nextIdx].name.toUpperCase()}`;
      ctaBtn.classList.remove('is-final');
    }
  }

  function renderHudGrid() {
    const nextIdx = getNextUnvisited();
    const activeCount = getTotalActiveMonths();
    const doneCount = getActiveVisitedCount();
    roadProgressNum.textContent = `${doneCount}/${activeCount}`;

    roadMiniDots.innerHTML = '';
    for (let i = 0; i < 12; i++) {
      if (isMonthSkipped(i)) continue;
      const dot = document.createElement('span');
      dot.className = 'road-dot' +
        (visited.has(i) ? ' is-visited' : '') +
        (i === nextIdx ? ' is-next' : '') +
        (i === BDAY_MONTH - 1 ? ' is-bday' : '');
      dot.title = MONTHS[i].name;
      dot.addEventListener('click', () => requestWalkToNode(i));
      roadMiniDots.appendChild(dot);
    }
    const fDot = document.createElement('span');
    fDot.className = 'road-dot is-final' + (allActiveVisited() ? ' is-unlocked' : '');
    fDot.title = 'Финал';
    fDot.addEventListener('click', () => requestWalkToNode(12));
    roadMiniDots.appendChild(fDot);

    updateCtaButton();
  }

  function markMonthVisited(idx) {
    const prevDone = getActiveVisitedCount();
    const total = getTotalActiveMonths();
    visited.add(idx);
    safeSaveSet(VISITED_KEY, visited);
    renderHudGrid();
    if (prevDone < total && getActiveVisitedCount() >= total) {
      showToast('Все месяцы открыты! Пора к финальному подарку 🎁');
      if (nodes[12]) spawnHearts(nodes[12].x, nodes[12].y - 10, 8);
    }
  }

  // Голосовой плеер
  function formatSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  function renderWaveform(seed) {
    voiceWave.innerHTML = '';
    for (let i = 0; i < WAVE_BARS; i++) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      const v = Math.abs(Math.sin(i * 0.48 + seed * 1.7) * 0.65 + Math.cos(i * 0.92 + seed) * 0.35);
      bar.style.height = Math.max(24, Math.min(100, Math.round(24 + v * 76))) + '%';
      voiceWave.appendChild(bar);
    }
  }

  function updateWave(ratio) {
    const r = Math.max(0, Math.min(1, ratio || 0));
    const bars = voiceWave.querySelectorAll('.bar');
    const filled = Math.round(r * bars.length);
    bars.forEach((b, i) => b.classList.toggle('active', i < filled));
  }

  function stopDemoChime() {
    if (chimeInterval) { clearInterval(chimeInterval); chimeInterval = null; }
  }

  function startDemoChime() {
    stopDemoChime();
    const ac = getAudioCtx();
    if (!ac) return;
    const notes = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];
    const playTone = () => {
      if (!sharedAudioCtx) return;
      const now = sharedAudioCtx.currentTime;
      const osc = sharedAudioCtx.createOscillator();
      const g = sharedAudioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = notes[chimeStep % notes.length];
      chimeStep++;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.45);
      osc.connect(g);
      g.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.48);
    };
    playTone();
    chimeInterval = setInterval(playTone, 500);
  }

  function stopVoice() {
    voiceAudio.pause();
    demoPlaying = false;
    stopDemoChime();
    if (demoTimer) { clearInterval(demoTimer); demoTimer = null; }
    voicePlayIcon.textContent = '▶';
    voicePlayBtn.classList.remove('playing');
    syncDucking();
  }

  function setupVoiceForMonth(mNum, bucket) {
    stopVoice();
    demoElapsed = 0;
    voiceAudio.removeAttribute('src');
    renderWaveform(mNum);
    updateWave(0);
    voiceFolderHint.textContent = `audio/${bucket.folder}.mp3`;

    if (bucket.voice && bucket.voice.url) {
      isDemoVoiceMode = false;
      voiceBox.classList.remove('hidden');
      voiceEmptyHint.classList.add('hidden');
      voiceTime.textContent = '0:00';
      voiceAudio.src = bucket.voice.url;
      voiceAudio.load();
    } else if (bucket.isDemo) {
      isDemoVoiceMode = true;
      voiceBox.classList.remove('hidden');
      voiceEmptyHint.classList.remove('hidden');
      voiceTime.textContent = formatSec(DEMO_DURATION);
    } else {
      isDemoVoiceMode = false;
      voiceBox.classList.add('hidden');
      voiceEmptyHint.classList.remove('hidden');
    }
  }

  voicePlayBtn.addEventListener('click', () => {
    if (isDemoVoiceMode) {
      if (demoPlaying) {
        stopVoice();
      } else {
        demoPlaying = true;
        voicePlayIcon.textContent = '■';
        voicePlayBtn.classList.add('playing');
        syncDucking();
        startDemoChime();
        let lastTs = performance.now();
        demoTimer = setInterval(() => {
          const now = performance.now();
          demoElapsed += (now - lastTs) / 1000;
          lastTs = now;
          if (demoElapsed >= DEMO_DURATION) {
            demoElapsed = 0;
            updateWave(0);
            voiceTime.textContent = formatSec(DEMO_DURATION);
            stopVoice();
            return;
          }
          updateWave(demoElapsed / DEMO_DURATION);
          voiceTime.textContent = formatSec(DEMO_DURATION - demoElapsed);
        }, 120);
      }
      return;
    }

    if (!voiceAudio.getAttribute('src')) return;
    if (voiceAudio.paused) voiceAudio.play().catch(() => {});
    else voiceAudio.pause();
  });

  voiceAudio.addEventListener('loadedmetadata', () => {
    voiceTime.textContent = formatSec(voiceAudio.duration);
  });
  voiceAudio.addEventListener('play', () => {
    voicePlayIcon.textContent = '■';
    voicePlayBtn.classList.add('playing');
    syncDucking();
  });
  voiceAudio.addEventListener('pause', () => {
    voicePlayIcon.textContent = '▶';
    voicePlayBtn.classList.remove('playing');
    syncDucking();
  });
  voiceAudio.addEventListener('timeupdate', () => {
    if (!voiceAudio.duration) return;
    updateWave(voiceAudio.currentTime / voiceAudio.duration);
    voiceTime.textContent = formatSec(voiceAudio.currentTime);
  });
  voiceAudio.addEventListener('ended', () => {
    updateWave(0);
    voiceAudio.currentTime = 0;
    voicePlayIcon.textContent = '▶';
    voicePlayBtn.classList.remove('playing');
    voiceTime.textContent = formatSec(voiceAudio.duration);
    syncDucking();
  });

  let scrubbing = false;
  function seekWave(clientX) {
    const rect = voiceWave.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    updateWave(ratio);
    if (isDemoVoiceMode) {
      demoElapsed = ratio * DEMO_DURATION;
      voiceTime.textContent = formatSec(DEMO_DURATION - demoElapsed);
    } else if (voiceAudio.duration) {
      voiceAudio.currentTime = ratio * voiceAudio.duration;
      voiceTime.textContent = formatSec(voiceAudio.currentTime);
    }
  }
  voiceWave.addEventListener('pointerdown', (e) => {
    scrubbing = true;
    voiceWave.setPointerCapture(e.pointerId);
    seekWave(e.clientX);
  });
  voiceWave.addEventListener('pointermove', (e) => { if (scrubbing) seekWave(e.clientX); });
  voiceWave.addEventListener('pointerup', () => { scrubbing = false; });
  voiceWave.addEventListener('pointercancel', () => { scrubbing = false; });

  // Календарь месяца (без стрелок перелистывания!)
  function updateViewedCounter(mNum, bucket) {
    const daysWithMedia = Object.keys(bucket.days);
    const viewedCount = daysWithMedia.filter(d => viewedDays.has(`${mNum}-${d}`)).length;
    monthViewedLabel.textContent = `просмотрено ${viewedCount} из ${daysWithMedia.length}`;
  }

  function renderMonthCalendar(idx) {
    openMonthIdx = idx;
    const info = MONTHS[idx];
    const mNum = info.id;
    const bucket = mediaStore ? mediaStore.months[mNum] : { folder: info.folder, days: {}, items: [], voice: null, isDemo: false };

    markMonthVisited(idx);

    monthTitle.textContent = `${info.name.toUpperCase()} ${YEAR}`;
    notebookPage.classList.toggle('is-may-bday', mNum === BDAY_MONTH);
    const customSub = (CONFIG.monthSubtitles && (CONFIG.monthSubtitles[mNum] || CONFIG.monthSubtitles[String(mNum)])) || '';
    monthSubtitle.textContent = customSub;
    monthSubtitle.classList.toggle('hidden', !customSub);

    setupVoiceForMonth(mNum, bucket);

    calendarGrid.innerHTML = '';
    const firstDayJs = new Date(YEAR, idx, 1).getDay();
    const leadEmpty = (firstDayJs + 6) % 7;
    const totalDays = MediaLoader.daysInMonth(YEAR, mNum);
    const totalCells = Math.ceil((leadEmpty + totalDays) / 7) * 7;

    for (let cellIdx = 0; cellIdx < totalCells; cellIdx++) {
      const day = cellIdx - leadEmpty + 1;
      const cell = document.createElement('div');
      const col = cellIdx % 7;
      const isWeekend = col >= 5;

      if (day < 1 || day > totalDays) {
        cell.className = 'cal-day empty';
        calendarGrid.appendChild(cell);
        continue;
      }

      const dayItems = bucket.days[day] || [];
      if (dayItems.length > 0) {
        const dayKey = `${mNum}-${day}`;
        const isViewed = viewedDays.has(dayKey);
        const tilt = (((day * 17 + mNum * 5) % 9) - 4) * 1.05;

        const isBirthdayCell = (mNum === BDAY_MONTH && day === BDAY_DAY);
        cell.className = 'cal-day has-media' + (dayItems.length > 1 ? ' is-stack' : '') + (isBirthdayCell ? ' is-birthday' : '');
        const numSpan = document.createElement('span');
        numSpan.className = 'cal-day-num';
        numSpan.textContent = day;
        cell.appendChild(numSpan);

        const mini = document.createElement('div');
        mini.className = 'mini-polaroid';
        mini.style.setProperty('--tilt', `${tilt.toFixed(1)}deg`);

        const box = document.createElement('div');
        box.className = 'mini-media-box';

        const cover = dayItems[0];
        if (cover.type === 'video') {
          const vid = document.createElement('video');
          vid.src = cover.url + '#t=0.1';
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          box.appendChild(vid);
          const playIcon = document.createElement('div');
          playIcon.className = 'mini-vid-play';
          playIcon.textContent = '▶';
          box.appendChild(playIcon);
        } else {
          const img = document.createElement('img');
          img.src = cover.url;
          img.alt = `${day} ${info.gen}`;
          img.loading = 'lazy';
          box.appendChild(img);
        }

        mini.appendChild(box);
        if (dayItems.length > 1) {
          const multi = document.createElement('span');
          multi.className = 'mini-multi-tag';
          multi.textContent = `x${dayItems.length}`;
          mini.appendChild(multi);
        }

        const sticker = document.createElement('img');
        sticker.className = 'px-sticker';
        sticker.src = isBirthdayCell ? STICKER_SVGS[0] : STICKER_SVGS[(day + mNum) % STICKER_SVGS.length];
        sticker.alt = '';
        mini.appendChild(sticker);

        cell.appendChild(mini);

        if (isBirthdayCell) {
          const bTag = document.createElement('span');
          bTag.className = 'bday-cell-tag';
          bTag.textContent = 'ДР ♥';
          cell.appendChild(bTag);
        }

        if (isViewed) {
          const chk = document.createElement('span');
          chk.className = 'cal-viewed-check';
          chk.textContent = '✓';
          cell.appendChild(chk);
        }

        cell.addEventListener('click', () => {
          viewedDays.add(dayKey);
          safeSaveSet(VIEWED_DAYS_KEY, viewedDays);
          if (!cell.querySelector('.cal-viewed-check')) {
            const chk = document.createElement('span');
            chk.className = 'cal-viewed-check';
            chk.textContent = '✓';
            cell.appendChild(chk);
          }
          updateViewedCounter(mNum, bucket);
          openPolaroid(dayItems, 0);
        });
      } else {
        const isBirthdayEmpty = (mNum === BDAY_MONTH && day === BDAY_DAY);
        cell.className = 'cal-day' + (isWeekend ? ' weekend' : '') + (isBirthdayEmpty ? ' is-birthday' : '');
        cell.textContent = day;
        if (isBirthdayEmpty) {
          const bTag = document.createElement('span');
          bTag.className = 'bday-cell-tag';
          bTag.textContent = 'ДР ♥';
          cell.appendChild(bTag);
        }
      }

      calendarGrid.appendChild(cell);
    }

    updateViewedCounter(mNum, bucket);
    monthFolderHint.textContent = `photos/${info.folder}/`;
    monthDemoFolder.textContent = `photos/${info.folder}/`;
    monthEmptyBar.classList.toggle('hidden', bucket.items.length > 0 || bucket.isDemo);
    monthDemoBar.classList.toggle('hidden', !bucket.isDemo);

    monthModal.classList.remove('hidden');
    monthModal.setAttribute('aria-hidden', 'false');
  }

  function closeMonthModal() {
    stopVoice();
    monthModal.classList.add('hidden');
    monthModal.setAttribute('aria-hidden', 'true');
    lastActionTs = performance.now();
  }

  // Полароид на жёлтом скотче
  function renderPolaroidSlide() {
    const item = activeDayItems[activeSlideIdx];
    if (!item) return;
    const mInfo = MONTHS[item.month - 1];
    const dateObj = new Date(YEAR, item.month - 1, item.day);
    const weekday = WEEKDAYS_FULL[dateObj.getDay()];

    const isBday = (item.month === BDAY_MONTH && item.day === BDAY_DAY);
    polaroidCard.classList.toggle('is-birthday', isBday);
    polBdayRibbon.textContent = CONFIG.birthdayRibbon || '♥ 15 МАЯ • С ДНЁМ РОЖДЕНИЯ, УЛЬЯНА ♥';
    polBdayRibbon.classList.toggle('hidden', !isBday);
    polBdayNote.textContent = CONFIG.birthdayWarmNote || '';
    polBdayNote.classList.toggle('hidden', !isBday || !CONFIG.birthdayWarmNote);

    const defaultCap = isBday
      ? (CONFIG.birthdayDefaultCaption || 'Тот самый букет с твоего дня рождения ♥')
      : 'Помнишь этот день?';
    polCaption.textContent = item.caption || defaultCap;
    polDateLine.textContent = `${item.day} ${mInfo.gen} ${YEAR}, ${weekday}`;
    polDemoTag.classList.toggle('hidden', !item.isDemo);
    polDoodle.textContent = isBday ? '💐 ♥ 🎂' : (item.day % 3 === 0 ? '★' : (item.day % 2 === 0 ? '♥' : '❄'));
    polFileHint.textContent = item.isDemo ? '' : item.filename;

    polVideo.pause();
    if (item.type === 'video') {
      polImg.classList.add('hidden');
      polVideo.classList.remove('hidden');
      polVideo.src = item.url;
      polVideo.load();
    } else {
      polVideo.classList.add('hidden');
      polVideo.removeAttribute('src');
      polImg.classList.remove('hidden');
      polImg.src = item.url;
      polImg.alt = item.caption || `${item.day} ${mInfo.gen}`;
    }

    syncDucking();

    const total = activeDayItems.length;
    const multi = total > 1;
    polPrev.classList.toggle('hidden', !multi);
    polNext.classList.toggle('hidden', !multi);
    polCounter.classList.toggle('hidden', !multi);
    polDots.classList.toggle('hidden', !multi);

    if (multi) {
      polCounter.textContent = `${activeSlideIdx + 1}/${total}`;
      polDots.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const d = document.createElement('button');
        d.className = 'pol-dot' + (i === activeSlideIdx ? ' active' : '');
        d.setAttribute('aria-label', `Фото ${i + 1}`);
        d.addEventListener('click', () => {
          activeSlideIdx = i;
          renderPolaroidSlide();
        });
        polDots.appendChild(d);
      }
    }
  }

  polVideo.addEventListener('play', syncDucking);
  polVideo.addEventListener('pause', syncDucking);
  polVideo.addEventListener('ended', syncDucking);

  let bdayFxRaf = null;
  let bdayParts = [];

  function stopBirthdayFx() {
    if (bdayFxRaf) { cancelAnimationFrame(bdayFxRaf); bdayFxRaf = null; }
    bdayParts = [];
    polaroidFxCanvas.classList.add('hidden');
  }

  function startBirthdayFx() {
    stopBirthdayFx();
    const w = window.innerWidth;
    const h = window.innerHeight;
    polaroidFxCanvas.width = w;
    polaroidFxCanvas.height = h;
    polaroidFxCanvas.classList.remove('hidden');
    const cols = ['#ff7ba0', '#ffd466', '#ffb8d0', '#fff0a8', '#ff547a'];
    for (let i = 0; i < 48; i++) {
      bdayParts.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.6,
        vx: (Math.random() - 0.5) * 32,
        vy: 38 + Math.random() * 48,
        size: 4 + (i % 3) * 2,
        color: cols[i % cols.length],
        phase: Math.random() * Math.PI * 2,
        isHeart: i % 4 === 0
      });
    }
    let lastT = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      polaroidFxCtx.clearRect(0, 0, polaroidFxCanvas.width, polaroidFxCanvas.height);
      for (const p of bdayParts) {
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(now * 0.002 + p.phase) * 22) * dt;
        if (p.y > polaroidFxCanvas.height + 16) {
          p.y = -12;
          p.x = Math.random() * polaroidFxCanvas.width;
        }
        polaroidFxCtx.fillStyle = p.color;
        const px = Math.round(p.x), py = Math.round(p.y);
        if (p.isHeart) {
          polaroidFxCtx.fillRect(px - 2, py, 2, 2);
          polaroidFxCtx.fillRect(px + 2, py, 2, 2);
          polaroidFxCtx.fillRect(px - 4, py + 2, 10, 2);
          polaroidFxCtx.fillRect(px - 2, py + 4, 6, 2);
          polaroidFxCtx.fillRect(px, py + 6, 2, 2);
        } else {
          polaroidFxCtx.fillRect(px, py, p.size, p.size);
        }
      }
      bdayFxRaf = requestAnimationFrame(tick);
    };
    bdayFxRaf = requestAnimationFrame(tick);
  }

  function openPolaroid(items, startIdx = 0) {
    activeDayItems = items;
    activeSlideIdx = startIdx;
    const tilt = ((items[0].day * 11) % 5 - 2) * 0.65;
    polaroidCard.style.setProperty('--card-tilt', window.innerWidth < 680 ? '0deg' : `${tilt.toFixed(1)}deg`);
    renderPolaroidSlide();
    polaroidModal.classList.remove('hidden');
    polaroidModal.setAttribute('aria-hidden', 'false');

    const cur = items[startIdx] || items[0];
    if (cur && cur.month === BDAY_MONTH && cur.day === BDAY_DAY) {
      Sfx.birthdayChime();
      startBirthdayFx();
    } else {
      Sfx.polaroidSnap();
      stopBirthdayFx();
    }
  }

  function closePolaroid() {
    stopBirthdayFx();
    polVideo.pause();
    polVideo.removeAttribute('src');
    syncDucking();
    polaroidModal.classList.add('hidden');
    polaroidModal.setAttribute('aria-hidden', 'true');
  }

  function stepPolaroid(delta) {
    if (activeDayItems.length <= 1) return;
    activeSlideIdx = (activeSlideIdx + delta + activeDayItems.length) % activeDayItems.length;
    renderPolaroidSlide();
  }

  polPrev.addEventListener('click', (e) => { e.stopPropagation(); stepPolaroid(-1); });
  polNext.addEventListener('click', (e) => { e.stopPropagation(); stepPolaroid(1); });

  let touchX = null;
  polFrame.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchX = e.touches[0].clientX;
  }, { passive: true });
  polFrame.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) stepPolaroid(dx < 0 ? 1 : -1);
  }, { passive: true });

  // Финал: сердце из белых полароидов
  const HeartFinale = (() => {
    let fxRaf = null;
    let fxStars = [];
    let fxSparks = [];
    let timers = [];
    let isOpen = false;
    let activeCards = [];

    function clearTimers() {
      timers.forEach(t => clearTimeout(t));
      timers = [];
    }

    // Симметричная разметка сердца: от НИЖНЕЙ точки вверх по обеим дугам к ВНУТРЕННЕМУ центру!
    function sampleHeartBottomToInner(count, cx, cy, scale) {
      const dense = 400;
      const raw = [];
      let totalLen = 0;
      for (let i = 0; i <= dense; i++) {
        const t = Math.PI * (1 - i / dense);
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 2.3;
        const x = hx * scale;
        const y = hy * scale;
        if (i > 0) totalLen += Math.hypot(x - raw[i - 1].x, y - raw[i - 1].y);
        raw.push({ x, y, s: totalLen });
      }

      const pointAtDist = (dist) => {
        let cur = 0;
        while (cur < raw.length - 2 && raw[cur + 1].s < dist) cur++;
        const a = raw[cur], b = raw[cur + 1];
        const frac = (dist - a.s) / ((b.s - a.s) || 1);
        return { x: a.x + (b.x - a.x) * frac, y: a.y + (b.y - a.y) * frac };
      };

      const evenCount = (count % 2 === 0) ? count : count + 1;
      const pairs = Math.max(1, (evenCount - 2) / 2);
      const pts = [];

      const bot = pointAtDist(0);
      pts.push({ x: cx + bot.x, y: cy + bot.y, wave: 0, side: 0 });

      for (let k = 1; k <= pairs; k++) {
        const p = pointAtDist((k / (pairs + 1)) * totalLen);
        pts.push({ x: cx - p.x, y: cy + p.y, wave: k, side: -1 });
        pts.push({ x: cx + p.x, y: cy + p.y, wave: k, side: 1 });
      }

      const inner = pointAtDist(totalLen);
      pts.push({ x: cx + inner.x, y: cy + inner.y, wave: pairs + 1, side: 0 });

      return pts.slice(0, count);
    }

    function resizeFx() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      finalFxCanvas.width = w;
      finalFxCanvas.height = h;
      fxStars = [];
      const count = Math.min(95, Math.floor((w * h) / 11000));
      for (let i = 0; i < count; i++) {
        fxStars.push({
          x: Math.floor(Math.random() * w),
          y: Math.floor(Math.random() * h),
          s: i % 6 === 0 ? 3 : 2,
          phase: Math.random() * Math.PI * 2,
          color: i % 5 === 0 ? '255,236,178' : '240,244,255'
        });
      }
    }

    function spawnBurst() {
      const rect = heartStage.getBoundingClientRect();
      const cx = rect.width ? (rect.left + rect.width / 2) : (window.innerWidth / 2);
      const cy = rect.height ? (rect.top + rect.height * 0.34) : (window.innerHeight * 0.42);
      const colors = ['#ffcb3c', '#ff6b86', '#ffffff', '#ffd4a3'];
      for (let i = 0; i < 56; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.6 + Math.random() * 4.8;
        fxSparks.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.8,
          life: 1,
          color: colors[i % colors.length],
          size: i % 3 === 0 ? 4 : 3
        });
      }
    }

    function tickFx(time) {
      if (!isOpen) { fxRaf = null; return; }
      const w = window.innerWidth, h = window.innerHeight;
      finalFxCtx.clearRect(0, 0, w, h);

      for (const s of fxStars) {
        const a = 0.25 + 0.75 * Math.abs(Math.sin(time * 0.0018 + s.phase));
        finalFxCtx.fillStyle = `rgba(${s.color},${a.toFixed(2)})`;
        finalFxCtx.fillRect(s.x, s.y, s.s, s.s);
      }

      for (let i = fxSparks.length - 1; i >= 0; i--) {
        const p = fxSparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.life -= 0.014;
        if (p.life <= 0) { fxSparks.splice(i, 1); continue; }
        finalFxCtx.globalAlpha = Math.max(0, p.life);
        finalFxCtx.fillStyle = p.color;
        finalFxCtx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        finalFxCtx.globalAlpha = 1;
      }

      fxRaf = requestAnimationFrame(tickFx);
    }

    function getGeom(count) {
      const rect = heartStage.getBoundingClientRect();
      const sw = rect.width || Math.min(window.innerWidth * 0.92, 560);
      const sh = rect.height || Math.min(window.innerHeight * 0.62, 480);
      const mob = sw < 480;
      const cardW = Math.round(Math.max(32, Math.min(mob ? 44 : 58, Math.min(sw, sh) * (mob ? 0.11 : 0.115))));
      const cardH = Math.round(cardW * 1.16);
      const padX = cardW * 0.68 + 8;
      const padY = cardH * 0.68 + 8;
      const scale = Math.max(5.5, Math.min((sw / 2 - padX) / 16, (sh / 2 - padY) / 15.2));
      return { sw, sh, cardW, cardH, pts: sampleHeartBottomToInner(count, sw / 2, sh / 2, scale) };
    }

    function build(replay = false) {
      clearTimers();
      heartStage.classList.remove('assembled');
      heartCardsLayer.innerHTML = '';
      activeCards = [];

      const mob = window.innerWidth < 640;
      const rawMax = mob ? (CONFIG.heartMaxCardsMobile || 24) : (CONFIG.heartMaxCardsDesktop || 34);
      const evenMax = (rawMax % 2 === 0) ? rawMax : rawMax + 1;
      const items = MediaLoader.pickHeartItems(mediaStore, evenMax);
      const hasReal = mediaStore && mediaStore.totalPhotos > 0;
      finalDemoNote.classList.toggle('hidden', Boolean(hasReal) || items.length === 0);

      if (!items.length) {
        heartEmptyBox.classList.remove('hidden');
        return;
      }
      heartEmptyBox.classList.add('hidden');
      heartCenterSub.textContent = hasReal ? `${mediaStore.totalPhotos} фото • кликни любой кадр` : 'демо-открытки • кликни любую';

      const geom = getGeom(items.length);
      heartStage.style.setProperty('--hc-w', `${geom.cardW}px`);
      heartStage.style.setProperty('--hc-h', `${geom.cardH}px`);

      const waveStepMs = mob ? 115 : 95;
      let maxWave = 0;

      items.forEach((item, i) => {
        const pt = geom.pts[i];
        if (!pt) return;
        if (pt.wave > maxWave) maxWave = pt.wave;

        const card = document.createElement('div');
        card.className = 'heart-card';
        card.style.zIndex = String(4 + pt.wave);

        const mw = document.createElement('div');
        mw.className = 'heart-card-media';
        if (item.type === 'video') {
          const v = document.createElement('video');
          v.src = item.url + '#t=0.1';
          v.muted = true;
          v.playsInline = true;
          v.preload = 'metadata';
          mw.appendChild(v);
          const pl = document.createElement('div');
          pl.className = 'heart-card-play';
          pl.textContent = '▶';
          mw.appendChild(pl);
        } else {
          const im = document.createElement('img');
          im.src = item.url;
          im.alt = item.caption || MONTHS[item.month - 1].name;
          mw.appendChild(im);
        }
        card.appendChild(mw);

        const dxOut = pt.x - geom.sw / 2;
        const dyOut = pt.y - geom.sh / 2;
        const startX = pt.x + dxOut * 0.45;
        const startY = pt.y + dyOut * 0.45 + 64;
        card.style.left = `${startX.toFixed(1)}px`;
        card.style.top = `${startY.toFixed(1)}px`;
        card.style.opacity = '0';

        const finalRot = pt.side === 0 ? 0 : (((i * 7) % 9 - 4) * 1.45);
        card.addEventListener('click', () => {
          const b = mediaStore ? mediaStore.months[item.month] : null;
          const stack = b && b.days[item.day] && b.days[item.day].length ? b.days[item.day] : [item];
          const found = Math.max(0, stack.findIndex(x => x.id === item.id));
          openPolaroid(stack, found);
        });

        heartCardsLayer.appendChild(card);
        activeCards.push({ el: card, rot: finalRot });

        const sideMicroDelay = pt.side === 1 ? 30 : 0;
        const delay = (replay ? 60 : 120) + pt.wave * waveStepMs + sideMicroDelay;
        timers.push(setTimeout(() => {
          card.style.left = `${pt.x.toFixed(1)}px`;
          card.style.top = `${pt.y.toFixed(1)}px`;
          card.style.transform = `translate(-50%, -50%) scale(1) rotate(${finalRot.toFixed(1)}deg)`;
          card.style.opacity = '1';
        }, delay));
        timers.push(setTimeout(() => card.classList.add('is-landed'), delay + 1020));
      });

      const doneDelay = (replay ? 60 : 120) + maxWave * waveStepMs + 960;
      timers.push(setTimeout(() => {
        heartStage.classList.add('assembled');
        Sfx.twinkle();
        spawnBurst();
      }, doneDelay));
    }

    function open() {
      isOpen = true;
      fxSparks = [];
      resizeFx();
      finalModal.classList.remove('hidden');
      finalModal.setAttribute('aria-hidden', 'false');
      BgMusic.enterFinale();
      requestAnimationFrame(() => build(false));
      if (!fxRaf) fxRaf = requestAnimationFrame(tickFx);
    }

    function close() {
      isOpen = false;
      clearTimers();
      if (fxRaf) { cancelAnimationFrame(fxRaf); fxRaf = null; }
      finalModal.classList.add('hidden');
      finalModal.setAttribute('aria-hidden', 'true');
      BgMusic.leaveFinale();
    }

    function handleResize() {
      if (!isOpen || !activeCards.length) return;
      resizeFx();
      const geom = getGeom(activeCards.length);
      heartStage.style.setProperty('--hc-w', `${geom.cardW}px`);
      heartStage.style.setProperty('--hc-h', `${geom.cardH}px`);
      activeCards.forEach((c, i) => {
        const pt = geom.pts[i];
        c.el.style.left = `${pt.x.toFixed(1)}px`;
        c.el.style.top = `${pt.y.toFixed(1)}px`;
        c.el.style.transform = `translate(-50%, -50%) scale(1) rotate(${c.rot.toFixed(1)}deg)`;
      });
    }

    return { open, close, replay: () => isOpen && build(true), handleResize, isOpen: () => isOpen };
  })();

  function openFinalLock() {
    lockPhotosCount.textContent = mediaStore ? mediaStore.totalPhotos : 0;
    lockVoicesCount.textContent = mediaStore ? mediaStore.totalVoices : 0;
    const totalAct = getTotalActiveMonths();
    const doneAct = getActiveVisitedCount();
    lockMonthsCount.textContent = `${doneAct}/${totalAct}`;
    lockDesc.textContent = `Открыто ${doneAct} из ${totalAct} месяцев. Обойди оставшиеся сундуки по дороге, или загляни в финал для проверки.`;
    const bgName = mediaStore && mediaStore.bgAudio ? `<code>${mediaStore.bgAudio.name}</code>` : '8-бит';
    const finName = mediaStore && mediaStore.finalAudio ? ` • Финал: <code>${mediaStore.finalAudio.name}</code>` : '';
    lockBgStatus.innerHTML = `Фон: ${bgName}${finName}`;
    finalLockModal.classList.remove('hidden');
    finalLockModal.setAttribute('aria-hidden', 'false');
  }

  function closeFinalLock() {
    finalLockModal.classList.add('hidden');
    finalLockModal.setAttribute('aria-hidden', 'true');
  }

  function openFinalFlow(force = false) {
    if (allActiveVisited() || force) {
      closeFinalLock();
      HeartFinale.open();
    } else {
      openFinalLock();
    }
  }

  function openLetter() {
    letterModal.classList.remove('hidden');
    letterModal.setAttribute('aria-hidden', 'false');
  }

  function closeLetter() {
    letterModal.classList.add('hidden');
    letterModal.setAttribute('aria-hidden', 'true');
  }

  closeMonthBtn.addEventListener('click', closeMonthModal);
  backToMapBtn.addEventListener('click', closeMonthModal);
  monthModal.addEventListener('click', (e) => { if (e.target === monthModal) closeMonthModal(); });

  closePolaroidBtn.addEventListener('click', closePolaroid);
  polaroidModal.addEventListener('click', (e) => { if (e.target === polaroidModal) closePolaroid(); });

  closeFinalLockBtn.addEventListener('click', closeFinalLock);
  lockContinueBtn.addEventListener('click', closeFinalLock);
  lockOpenAnywayBtn.addEventListener('click', () => openFinalFlow(true));
  finalLockModal.addEventListener('click', (e) => { if (e.target === finalLockModal) closeFinalLock(); });

  closeFinalBtn.addEventListener('click', () => HeartFinale.close());
  finalBackBtn.addEventListener('click', () => HeartFinale.close());
  replayHeartBtn.addEventListener('click', () => HeartFinale.replay());
  openLetterBtn.addEventListener('click', openLetter);

  closeLetterBtn.addEventListener('click', closeLetter);
  letterOkBtn.addEventListener('click', closeLetter);
  letterModal.addEventListener('click', (e) => { if (e.target === letterModal) closeLetter(); });

  ctaBtn.addEventListener('click', () => {
    if (pendingNodeIdx !== null) return;
    requestWalkToNode(getNextUnvisited());
  });

  resetBtn.addEventListener('click', () => {
    visited.clear();
    viewedDays.clear();
    safeSaveSet(VISITED_KEY, visited);
    safeSaveSet(VIEWED_DAYS_KEY, viewedDays);
    currentNodeIdx = -1;
    pathPos = 0;
    targetPos = 0;
    pendingNodeIdx = null;
    manualCamOffset = 0;
    facingDir = 1;
    walkScript = [];
    arrivalWaitUntil = 0;
    roadRunner = null;
    fallingSnowClump = null;
    specialStar = null;
    const g = CONFIG.greetingBubble || { who: 'zhenya', text: 'Уль, пошли? Я тут наш 2026 собрал!' };
    showBubble(g.who || 'zhenya', typeof g === 'string' ? g : g.text, 0);
    lastActionTs = performance.now();
    renderHudGrid();
    showToast('Прогресс сброшен');
  });

  document.addEventListener('keydown', (e) => {
    if (!letterModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeLetter();
      return;
    }
    if (!polaroidModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closePolaroid();
      else if (e.key === 'ArrowLeft') stepPolaroid(-1);
      else if (e.key === 'ArrowRight') stepPolaroid(1);
      return;
    }
    if (!finalModal.classList.contains('hidden')) {
      if (e.key === 'Escape') HeartFinale.close();
      return;
    }
    if (!finalLockModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeFinalLock();
      return;
    }
    if (!monthModal.classList.contains('hidden')) {
      if (e.key === 'Escape') closeMonthModal();
      return;
    }
    if (pwaActive) { if (e.key === 'Escape') dismissPwaPrompt(); return; }
    if (introActive) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dismissIntro(true); } return; }
    if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') && pendingNodeIdx === null) {
      e.preventDefault();
      requestWalkToNode(getNextUnvisited());
    }
  });

  function applyMediaStore(store) {
    mediaStore = store;
    repoStatus.textContent = store.sourceLabel;
    const hasReal = store.totalPhotos > 0 || store.totalVoices > 0 || Boolean(store.bgAudio) || Boolean(store.finalAudio);
    exportManifestBtn.classList.toggle('hidden', !hasReal || store.source === 'manifest');
    if (currentNodeIdx >= 0 && currentNodeIdx < 12 && isMonthSkipped(currentNodeIdx)) {
      let back = currentNodeIdx - 1;
      while (back >= 0 && isMonthSkipped(back)) back--;
      currentNodeIdx = back;
      if (nodes.length) {
        pathPos = currentNodeIdx >= 0 ? nodes[currentNodeIdx].sampleIdx : 0;
        targetPos = pathPos;
      }
    }
    BgMusic.attachSources(store.bgAudio, store.finalAudio);
    renderHudGrid();
  }

  MediaLoader.loadAll(CONFIG).then(applyMediaStore).catch(() => {
    repoStatus.textContent = 'демо-режим';
  });

  localFolderInput.addEventListener('change', async (e) => {
    if (!e.target.files || !e.target.files.length) return;
    repoStatus.textContent = 'читаю папку...';
    const localStore = await MediaLoader.loadFromLocalFiles(e.target.files, CONFIG);
    applyMediaStore(localStore);
    showToast(`Найдено: ${localStore.totalPhotos} фото • ${localStore.totalVoices} голос`);
    if (!monthModal.classList.contains('hidden') && openMonthIdx >= 0) {
      renderMonthCalendar(openMonthIdx);
    }
    if (HeartFinale.isOpen()) HeartFinale.replay();
  });

  exportManifestBtn.addEventListener('click', () => {
    if (!mediaStore) return;
    MediaLoader.exportManifestJson(mediaStore, YEAR);
    showToast('media.json скачан! Закинь в корень репы.');
  });

  // Построение горизонтального мира слева направо
  function roadYAt(worldX) {
    return roadBaseY + Math.sin(worldX * 0.0085) * 14 + Math.cos(worldX * 0.019) * 5;
  }

  function buildWorld() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    isMobile = vw < 680;

    if (isMobile) {
      bufW = 224;
      bufH = Math.max(330, Math.min(480, Math.round(bufW * (vh / vw))));
    } else {
      bufH = 276;
      bufW = Math.max(400, Math.min(600, Math.round(bufH * (vw / vh))));
    }

    bufCanvas.width = bufW;
    bufCanvas.height = bufH;
    bufCtx.imageSmoothingEnabled = false;

    mapCanvas.width = vw;
    mapCanvas.height = vh;
    mapCtx.imageSmoothingEnabled = false;

    horizonY = Math.round(bufH * 0.30);
    roadBaseY = isMobile ? Math.round(bufH * 0.62) : Math.round(bufH * 0.68);

    nodes = [];
    for (let idx = 0; idx < 13; idx++) {
      const isFinal = idx === 12;
      const wx = FIRST_STATION_X + idx * STATION_GAP;
      const wy = Math.round(roadYAt(wx));
      nodes.push({
        index: idx,
        isFinal,
        x: wx,
        y: wy,
        shortName: isFinal ? 'ФИНАЛ' : MONTHS[idx].shortName,
        name: isFinal ? 'Финал' : MONTHS[idx].name,
        sampleIdx: 0
      });
    }

    pathSamples = [];
    for (let x = START_X; x <= nodes[12].x; x += 2) {
      const seg = Math.max(0, Math.floor((x - FIRST_STATION_X) / STATION_GAP));
      pathSamples.push({
        x,
        y: roadYAt(x),
        segmentIdx: x < FIRST_STATION_X ? -1 : seg
      });
    }

    nodes.forEach(n => {
      let best = 0, bestD = 99999;
      for (let i = 0; i < pathSamples.length; i++) {
        const d = Math.abs(pathSamples[i].x - n.x);
        if (d < bestD) { bestD = d; best = i; }
      }
      n.sampleIdx = best;
    });

    if (currentNodeIdx === -1 && visited.size > 0) {
      const validVis = Array.from(visited).filter(i => i >= 0 && i < 12 && !isMonthSkipped(i));
      if (validVis.length) currentNodeIdx = Math.max(...validVis);
    }
    pathPos = currentNodeIdx >= 0 ? nodes[currentNodeIdx].sampleIdx : 0;
    targetPos = pathPos;

    const bx = Math.round((nodes[2].x + nodes[3].x) / 2);
    bridgePos = { x: bx, y: Math.round(roadYAt(bx)) };

    props = [];
    props.push({ type: 'signpost', x: START_X + 46, y: Math.round(roadYAt(START_X + 46)) - 22 });

    const finalX = nodes[12].x;
    props.push({ type: 'cabin', x: finalX + 62, y: Math.round(roadYAt(finalX)) - 26 });
    props.push({ type: 'arch', x: finalX - 58, y: Math.round(roadYAt(finalX - 58)) + 4 });
    props.push({ type: 'xmas', x: finalX - 28, y: Math.round(roadYAt(finalX - 28)) - 26 });

    const landmarks = [
      // Январь: зимняя аллея со снеговиком
      { x: nodes[0].x - 36, dy: -26, type: 'lamp' },
      { x: nodes[0].x + 42, dy: -22, type: 'snowman' },
      { x: nodes[0].x + 92, dy: -24, type: 'fence' },
      // Февраль: 14 февраля, почтовый ящик с сердцем и фонари
      { x: nodes[1].x - 30, dy: -22, type: 'mailbox' },
      { x: nodes[1].x + 36, dy: -26, type: 'lamp' },
      { x: nodes[1].x + 95, dy: 24, type: 'bush_berry' },
      // Март: подснежный куст и начало ручья
      { x: nodes[2].x - 34, dy: -22, type: 'bush_berry' },
      { x: nodes[2].x + 34, dy: -24, type: 'bare_tree' },
      // Апрель: замёрзший прудик и первые цветы
      { x: nodes[3].x + 48, dy: 26, type: 'pond' },
      { x: nodes[3].x - 32, dy: -22, type: 'flowers' },
      // Май (15 мая ДР Ульяны!): цветущие деревья, праздничный тортик со свечками и букет!
      { x: nodes[4].x - 54, dy: -26, type: 'spring_tree' },
      { x: nodes[4].x - 24, dy: -19, type: 'bday_bouquet' },
      { x: nodes[4].x + 26, dy: -19, type: 'bday_cake' },
      { x: nodes[4].x + 62, dy: -26, type: 'spring_tree' },
      { x: nodes[4].x + 16, dy: 21, type: 'flowers' },
      { x: nodes[4].x - 74, dy: 22, type: 'flowers' },
      // Июнь: гирлянды и фонарь
      { x: nodes[5].x - 34, dy: -24, type: 'lamp' },
      { x: nodes[5].x + 42, dy: -24, type: 'garland' },
      { x: nodes[5].x + 96, dy: -22, type: 'spring_tree' },
      // Июль: летний костёр и поленница
      { x: nodes[6].x - 34, dy: -22, type: 'campfire' },
      { x: nodes[6].x - 56, dy: -24, type: 'woodpile' },
      { x: nodes[6].x + 42, dy: -20, type: 'bench' },
      // Август: рыжий котик, гирлянда и фонарь
      { x: nodes[7].x - 30, dy: -20, type: 'cat' },
      { x: nodes[7].x + 36, dy: -26, type: 'lamp' },
      { x: nodes[7].x + 94, dy: -24, type: 'garland' },
      // Сентябрь: золотые осенние деревья и кусты
      { x: nodes[8].x - 42, dy: -26, type: 'autumn_tree' },
      { x: nodes[8].x + 36, dy: -20, type: 'bush_autumn' },
      { x: nodes[8].x + 92, dy: -26, type: 'autumn_tree' },
      // Октябрь: светящаяся тыква, клён и заборчик
      { x: nodes[9].x - 32, dy: -20, type: 'pumpkin' },
      { x: nodes[9].x + 38, dy: -26, type: 'autumn_tree' },
      { x: nodes[9].x + 92, dy: -22, type: 'fence' },
      { x: nodes[9].x - 72, dy: 24, type: 'bush_autumn' },
      // Ноябрь: поленница, фонарь и костёр
      { x: nodes[10].x - 36, dy: -22, type: 'woodpile' },
      { x: nodes[10].x + 36, dy: -26, type: 'lamp' },
      { x: nodes[10].x + 88, dy: -22, type: 'campfire' },
      // Декабрь: нарядная ёлка, снеговик, гирлянда и фонари
      { x: nodes[11].x - 38, dy: -24, type: 'xmas' },
      { x: nodes[11].x + 36, dy: -20, type: 'snowman' },
      { x: nodes[11].x + 86, dy: -26, type: 'lamp' },
      { x: nodes[11].x + 128, dy: -24, type: 'garland' }
    ];

    landmarks.forEach(lm => {
      const ly = Math.max(horizonY + 12, Math.min(bufH - 12, Math.round(roadYAt(lm.x) + lm.dy)));
      props.push({ type: lm.type, x: lm.x, y: ly });
    });

    for (let x = 96; x < WORLD_W - 100; x += 265) {
      if (Math.abs(x - bridgePos.x) < 42) continue;
      const tooClose = props.some(p => Math.abs(p.x - x) < 26 && p.y < roadYAt(x));
      if (!tooClose) {
        props.push({ type: 'lamp', x, y: Math.round(roadYAt(x)) - 25 });
      }
    }

    for (let x = 24; x < WORLD_W - 24; x += 38) {
      if (Math.abs(x - bridgePos.x) < 34) continue;
      const monthApprox = Math.max(0, Math.min(12, Math.floor((x - FIRST_STATION_X + 110) / STATION_GAP)));

      const topY = Math.round(horizonY + 14 + ((x * 13) % Math.max(12, roadBaseY - horizonY - 46)));
      const blockedTop = props.some(p => Math.hypot(p.x - x, p.y - topY) < 26) ||
        nodes.some(n => Math.hypot(n.x - x, n.y - topY) < 30);
      if (!blockedTop && topY < roadYAt(x) - 20) {
        let treeType = (x % 76 === 0) ? 'pine_tall' : 'pine_small';
        if (monthApprox === 4 || monthApprox === 5) treeType = (x % 76 === 0) ? 'spring_tree' : 'pine_small';
        else if (monthApprox === 8 || monthApprox === 9) treeType = (x % 76 === 0) ? 'autumn_tree' : 'bare_tree';
        else if (monthApprox === 2 || monthApprox === 10) treeType = (x % 114 === 0) ? 'bare_tree' : 'pine_tall';
        props.push({ type: treeType, x: x + ((x * 7) % 13) - 6, y: topY });
      }

      const botBase = Math.round(roadYAt(x) + 34 + ((x * 11) % 24));
      if (botBase < bufH - 18 && (x % 114 === 24)) {
        const blockedBot = props.some(p => Math.hypot(p.x - x, p.y - botBase) < 30);
        if (!blockedBot) {
          const fgType = (monthApprox === 8 || monthApprox === 9) ? 'bush_autumn' : ((monthApprox === 4 || monthApprox === 5) ? 'flowers' : 'pine_small');
          props.push({ type: fgType, x, y: botBase });
        }
      }
    }

    const anchor = pathSamples[Math.round(pathPos)] || { x: START_X };
    camX = clampCam(anchor.x - bufW * (isMobile ? 0.35 : 0.32));

    hdFlakes.length = 0;
    const fCount = isMobile ? 55 : 95;
    for (let i = 0; i < fCount; i++) {
      const layer = i % 3;
      hdFlakes.push({
        x: Math.random() * mapCanvas.width,
        y: Math.random() * mapCanvas.height,
        layer,
        size: layer === 0 ? 2 : (layer === 1 ? 3 : 4.5),
        vy: layer === 0 ? 24 + Math.random() * 14 : (layer === 1 ? 42 + Math.random() * 20 : 68 + Math.random() * 28),
        vx: -10 - layer * 7 + (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function clampCam(val) {
    return Math.max(0, Math.min(Math.max(0, WORLD_W - bufW), val));
  }

  function spawnHearts(wx, wy, count = 5) {
    for (let i = 0; i < count; i++) {
      hearts.push({
        x: wx + (Math.random() - 0.5) * 16,
        y: wy - 18 + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 10,
        vy: -18 - Math.random() * 14,
        life: 1
      });
    }
  }

  function spawnChestBurst(wx, wy) {
    chestFlash = { x: wx, y: wy - 6, life: 1 };
    const cols = ['#fff6bd', '#ffcb3c', '#ff85a2', '#ffffff'];
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const spd = 22 + Math.random() * 38;
      sparkles.push({
        x: wx,
        y: wy - 7,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 16,
        life: 1,
        color: cols[i % cols.length]
      });
    }
  }

  const TYPING_CPS = typeof CONFIG.typingCharsPerSec === 'number'
    ? Math.max(24, Math.min(60, CONFIG.typingCharsPerSec))
    : 40;

  function calcReadMs(text) {
    const len = (text || '').length;
    return Math.max(2400, 1650 + len * 46);
  }

  function calcTotalLineSec(text) {
    const len = (text || '').length;
    return (len / TYPING_CPS) + Math.max(2.15, 1.45 + len * 0.044);
  }

  function showBubble(who, text, holdMs = null) {
    const txt = text || '';
    const effectiveHold = (holdMs === 0) ? 0 : (typeof holdMs === 'number' ? Math.max(holdMs, calcReadMs(txt)) : calcReadMs(txt));
    activeBubble = {
      who: who || 'zhenya',
      text: txt,
      shown: 0,
      startTs: performance.now(),
      holdMs: effectiveHold,
      lastBlipChar: 0
    };
  }

  function triggerRoadEvent(eventName, curAnchor) {
    const now = performance.now();
    if (eventName === 'snow_drop') {
      Sfx.stepSnow();
      fallingSnowClump = {
        x: curAnchor.x - 8,
        y: curAnchor.y - 54,
        targetY: curAnchor.y - 22,
        landed: false
      };
    } else if (eventName === 'shooting_star') {
      Sfx.twinkle();
      specialStar = {
        x: bufW * 0.20,
        y: horizonY * 0.16,
        vx: 155,
        vy: 56,
        life: 1
      };
    } else if (eventName === 'bridge_slip') {
      Sfx.boing();
      zhenyaSlipUntil = now + 520;
      for (let i = 0; i < 8; i++) {
        snowPuffs.push({
          x: curAnchor.x - 8 + (Math.random() - 0.5) * 10,
          y: curAnchor.y + 1,
          vx: (Math.random() - 0.5) * 32,
          vy: -12 - Math.random() * 14,
          life: 1
        });
      }
    } else if (eventName === 'petal_swirl') {
      Sfx.twinkle();
      petalBurstUntil = now + 3800;
    } else if (eventName === 'bunny_hop') {
      roadRunner = {
        kind: 'bunny',
        x: camX + bufW + 14,
        y: Math.max(horizonY + 14, curAnchor.y - 28),
        vx: -54,
        dir: -1,
        hopPhase: 0
      };
    } else if (eventName === 'nolya_peek') {
      Sfx.catMeow();
      roadRunner = {
        kind: 'nolya',
        x: camX - 18,
        y: Math.max(horizonY + 15, curAnchor.y - 26),
        vx: 44,
        dir: 1,
        hopPhase: 0
      };
    }
  }

  function openNode(idx) {
    lastActionTs = performance.now();
    if (nodes[idx].isFinal) {
      showBubble('zhenya', 'С Новым годом, солнышко ♥', 2800);
      openFinalFlow(false);
    } else {
      const m = MONTHS[idx];
      const hasVoice = Boolean(mediaStore && mediaStore.months[m.id].voice);
      const arrMap = CONFIG.arrivalPhrases || {};
      const custom = arrMap[idx] || arrMap[String(idx)];
      if (hasVoice) {
        showBubble('zhenya', `${m.name}! Включай там голосовое`, 2800);
      } else if (custom && custom.text) {
        showBubble(custom.who || 'zhenya', custom.text, 2800);
      } else {
        showBubble(idx % 2 === 0 ? 'zhenya' : 'ulyana', `${m.name}! Открывай скорее`, 2600);
      }
      renderMonthCalendar(idx);
    }
  }

  function requestWalkToNode(idx) {
    if (idx < 0 || idx >= nodes.length) return;
    if (!nodes[idx].isFinal && isMonthSkipped(idx)) return;
    lastActionTs = performance.now();



    if (!isNodeUnlocked(idx)) {
      if (idx === 12) {
        openFinalLock();
        return;
      }
      const list = CONFIG.lockedPhrases || [{ who: 'zhenya', text: 'Не спеши, всё по порядку!' }];
      const line = list[lockedPhraseCursor % list.length];
      lockedPhraseCursor++;
      Sfx.lockedBump();
      showBubble(line.who, line.text, 2800);
      return;
    }

    if (idx === 12) BgMusic.unlockFinal();
    manualCamOffset = 0;
    pendingNodeIdx = idx;
    walkStartPos = pathPos;
    targetPos = nodes[idx].sampleIdx;

    if (Math.abs(targetPos - pathPos) < 2) {
      currentNodeIdx = idx;
      pendingNodeIdx = null;
      spawnHearts(nodes[idx].x, nodes[idx].y, 5);
      Sfx.chestOpen();
      spawnChestBurst(nodes[idx].x, nodes[idx].y);
      openNode(idx);
      updateCtaButton();
      return;
    }

    // Если уже стоим и ждём дочитывания последней реплики, повторный клик сразу открывает сундук!
    if (arrivalWaitUntil > 0 && pendingNodeIdx === idx) {
      arrivalWaitUntil = 0;
      const arrivedNow = pendingNodeIdx;
      pendingNodeIdx = null;
      walkScript = [];
      facingDir = 1;
      if (arrivedNow === BDAY_MONTH - 1) Sfx.birthdayChime(); else Sfx.chestOpen();
      spawnHearts(nodes[arrivedNow].x, nodes[arrivedNow].y, 6);
      spawnChestBurst(nodes[arrivedNow].x, nodes[arrivedNow].y);
      triggerZoneBanner(arrivedNow);
      updateCtaButton();
      openNode(arrivedNow);
      return;
    }

    walkScriptShown.clear();
    arrivalWaitUntil = 0;
    walkStartTs = performance.now();

    const dlgMap = CONFIG.walkDialogues || {};
    const customDlg = dlgMap[idx] || dlgMap[String(idx)];
    const skippedOnWay = [];
    if (targetPos > walkStartPos && currentNodeIdx < idx - 1) {
      for (let k = Math.max(0, currentNodeIdx + 1); k < idx; k++) {
        if (isMonthSkipped(k)) skippedOnWay.push(k);
      }
    }
    let rawLines = [];
    if (skippedOnWay.length > 0 && targetPos > walkStartPos) {
      const sNotes = CONFIG.skippedMonthPhrases || {};
      const firstSkip = skippedOnWay[0];
      const skipDlg = dlgMap[firstSkip] || dlgMap[String(firstSkip)];
      const evLine = Array.isArray(skipDlg) ? skipDlg.find(d => d && d.event) : null;
      if (evLine) rawLines.push(evLine);
      const customNote = sNotes[firstSkip + 1] || sNotes[String(firstSkip + 1)];
      rawLines.push({
        who: 'zhenya',
        text: customNote || `${nodes[firstSkip].name} пролетаем, там не фоткались. Дальше ${nodes[idx].name.toLowerCase()}!`
      });
      if (Array.isArray(customDlg) && customDlg.length > 0) {
        rawLines.push(customDlg[0]);
      }
    } else if (Array.isArray(customDlg) && customDlg.length > 0 && targetPos > walkStartPos) {
      rawLines = customDlg;
    } else if (targetPos < walkStartPos) {
      rawLines = [{ who: 'ulyana', text: `Вернёмся в ${nodes[idx].name.toLowerCase()}!` }];
    } else {
      rawLines = [{ who: 'zhenya', text: `Идём дальше -> ${nodes[idx].name}!` }];
    }

    let cursorSec = 0.25;
    walkScript = rawLines.map((entry, i) => {
      const startSec = cursorSec;
      const durSec = calcTotalLineSec(entry.text);
      cursorSec += durSec;
      return {
        startSec,
        durSec,
        who: entry.who || (i % 2 === 0 ? 'zhenya' : 'ulyana'),
        text: entry.text,
        event: entry.event || null
      };
    });

    const spanSamples = Math.abs(targetPos - walkStartPos);
    if (spanSamples > 180 && skippedOnWay.length === 0) {
      walkPlannedDurationSec = Math.min(4.8, Math.max(2.6, spanSamples / 70));
    } else {
      walkPlannedDurationSec = Math.max(4.6, cursorSec + 0.35);
    }

    const hasScriptEvent = walkScript.some(w => w.event);
    if (!hasScriptEvent && targetPos > walkStartPos && (performance.now() - lastAmbientEventTs > 14000) && Math.random() < 0.22) {
      lastAmbientEventTs = performance.now();
      const bgEv = Math.random() < 0.5 ? 'bunny_hop' : 'shooting_star';
      walkScript.push({ startSec: walkPlannedDurationSec * 0.45, durSec: 0, who: null, text: '', event: bgEv });
    }

    activeBubble = null;
    updateCtaButton();
  }

  function screenToWorld(clientX, clientY) {
    const rect = mapCanvas.getBoundingClientRect();
    const bx = ((clientX - rect.left) / rect.width) * bufW;
    const by = ((clientY - rect.top) / rect.height) * bufH;
    return { wx: bx + camX, wy: by };
  }

  const INTERACTIVE_PROPS = new Set(['cat', 'snowman', 'mailbox', 'campfire', 'pumpkin', 'xmas', 'bday_bouquet', 'bday_cake', 'cabin']);

  function findHitNode(wx, wy) {
    const rad = isMobile ? 22 : 20;
    for (let i = 0; i < nodes.length; i++) {
      if (!nodes[i].isFinal && isMonthSkipped(i)) continue;
      if (Math.hypot(wx - nodes[i].x, wy - (nodes[i].y - 3)) <= rad) return i;
    }
    return -1;
  }

  function findHitProp(wx, wy) {
    const rad = isMobile ? 20 : 17;
    for (const p of props) {
      if (!INTERACTIVE_PROPS.has(p.type)) continue;
      if (Math.hypot(wx - p.x, wy - (p.y - 9)) <= rad) return p;
    }
    return null;
  }

  function triggerEasterEgg(p) {
    p.bounceUntil = performance.now() + 340;
    lastActionTs = performance.now();

    if (p.type === 'cat') {
      const list = CONFIG.nolyaPhrases || [
        { who: 'ulyana', text: 'Ноля, иди поглажу! Мур-мур ♥', mood: 'love' },
        { who: 'zhenya', text: 'Опять смотрит так, будто я ему должен...', mood: 'sass' }
      ];
      const item = list[nolyaPhraseCursor % list.length];
      nolyaPhraseCursor++;
      if (item.mood === 'sass') {
        Sfx.catSass();
        snowPuffs.push({ x: p.x, y: p.y - 10, vx: -10, vy: -14, life: 1 });
      } else if (item.mood === 'hop') {
        Sfx.catMeow();
        spawnChestBurst(p.x, p.y - 4);
      } else {
        Sfx.catMeow();
        spawnHearts(p.x, p.y - 4, 6);
      }
      showBubble(item.who || 'ulyana', item.text);
    } else if (p.type === 'snowman') {
      Sfx.boing();
      for (let i = 0; i < 8; i++) {
        snowPuffs.push({ x: p.x + (Math.random() - 0.5) * 10, y: p.y - 8, vx: (Math.random() - 0.5) * 28, vy: -14 - Math.random() * 16, life: 1 });
      }
      showBubble('zhenya', 'Снеговик передаёт тебе привет!', 2600);
    } else if (p.type === 'mailbox') {
      Sfx.bell();
      spawnHearts(p.x, p.y - 8, 6);
      showBubble('zhenya', 'Там валентинка для тебя: люблю тебя ♥', 3000);
    } else if (p.type === 'campfire') {
      Sfx.firePop();
      for (let i = 0; i < 12; i++) {
        campfireEmbers.push({ x: p.x + (Math.random() - 0.5) * 6, y: p.y - 6, vx: (Math.random() - 0.5) * 26, vy: -24 - Math.random() * 20, life: 1 });
      }
      showBubble('ulyana', 'Ого, аж рукам теплее стало!', 2600);
    } else if (p.type === 'pumpkin') {
      Sfx.spook();
      spawnChestBurst(p.x, p.y);
      showBubble('zhenya', 'Бу! Не испугалась, Уль? хаха', 2600);
    } else if (p.type === 'xmas') {
      Sfx.twinkle();
      spawnChestBurst(p.x, p.y - 4);
      showBubble('zhenya', 'Загадывай желание, пока гирлянда горит!', 3000);
    } else if (p.type === 'bday_bouquet') {
      Sfx.birthdayChime();
      spawnHearts(p.x, p.y - 8, 7);
      spawnChestBurst(p.x, p.y - 4);
      showBubble('zhenya', '15 мая! Тот самый букет для тебя ♥', 3200);
    } else if (p.type === 'bday_cake') {
      Sfx.birthdayChime();
      spawnChestBurst(p.x, p.y - 4);
      showBubble('ulyana', 'Задуваю свечки! Желание загадала ♥', 3000);
    } else if (p.type === 'cabin') {
      Sfx.bell();
      smokePuffs.push({ x: p.x + 7, y: p.y - 25, life: 1 });
      smokePuffs.push({ x: p.x + 9, y: p.y - 28, life: 1 });
      showBubble('zhenya', 'Там внутри тепло, чай и наш финал ♥', 2800);
    }
  }

  mapCanvas.addEventListener('pointerdown', (e) => {
    isDraggingCam = true;
    dragMoved = false;
    dragStartClientX = e.clientX;
    dragStartCamX = camX;
    mapCanvas.classList.add('is-dragging');
    mapCanvas.setPointerCapture(e.pointerId);
  });

  mapCanvas.addEventListener('pointermove', (e) => {
    if (isDraggingCam) {
      const dxScreen = e.clientX - dragStartClientX;
      if (Math.abs(dxScreen) > 6) dragMoved = true;
      if (dragMoved) {
        const scale = bufW / Math.max(1, mapCanvas.clientWidth);
        const desiredCam = clampCam(dragStartCamX - dxScreen * scale);
        const anchor = pathSamples[Math.round(pathPos)] || { x: START_X };
        const baseCam = clampCam(anchor.x - bufW * (isMobile ? 0.35 : 0.32));
        manualCamOffset = desiredCam - baseCam;
        camX = desiredCam;
      }
      return;
    }

    const pt = screenToWorld(e.clientX, e.clientY);
    hoveredIdx = findHitNode(pt.wx, pt.wy);
    hoveredProp = hoveredIdx >= 0 ? null : findHitProp(pt.wx, pt.wy);
    mapCanvas.style.cursor = (hoveredIdx >= 0 || hoveredProp) ? 'pointer' : 'grab';
  });

  function endPointerDrag(e) {
    if (!isDraggingCam) return;
    isDraggingCam = false;
    mapCanvas.classList.remove('is-dragging');
    if (!dragMoved && e && typeof e.clientX === 'number') {
      const pt = screenToWorld(e.clientX, e.clientY);
      const hit = findHitNode(pt.wx, pt.wy);
      if (hit >= 0) {
        requestWalkToNode(hit);
      } else {
        const propHit = findHitProp(pt.wx, pt.wy);
        if (propHit) triggerEasterEgg(propHit);
      }
    }
  }

  mapCanvas.addEventListener('pointerup', endPointerDrag);
  mapCanvas.addEventListener('pointercancel', () => {
    isDraggingCam = false;
    mapCanvas.classList.remove('is-dragging');
  });

  let prevFrameTime = performance.now();

  function drawLightBloom(ctx2, screenX, screenY, radiusPx, r, g, b, alpha) {
    if (screenX < -radiusPx || screenX > mapCanvas.width + radiusPx) return;
    const grad = ctx2.createRadialGradient(screenX, screenY, 0, screenX, screenY, radiusPx);
    grad.addColorStop(0, `rgba(${r},${g},${b},${alpha.toFixed(3)})`);
    grad.addColorStop(0.45, `rgba(${r},${g},${b},${(alpha * 0.36).toFixed(3)})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx2.fillStyle = grad;
    ctx2.beginPath();
    ctx2.arc(screenX, screenY, radiusPx, 0, Math.PI * 2);
    ctx2.fill();
  }

  function renderGame(time) {
    // Честный dt в секундах: идеально стабильные 60 FPS (и 120/144 Гц без ускорения)
    const dtSec = Math.min(0.05, Math.max(0.001, (time - prevFrameTime) / 1000));
    prevFrameTime = time;

    // 1. Размеренная прогулка с честными таймингами под чтение всех реплик
    let isWalking = false;
    const diff = targetPos - pathPos;
    if (Math.abs(diff) > 0.3) {
      isWalking = true;
      const totalSpan = Math.max(1, Math.abs(targetPos - walkStartPos));
      const speedPerSec = totalSpan / Math.max(2.4, walkPlannedDurationSec);
      const step = Math.min(Math.abs(diff), speedPerSec * dtSec);
      pathPos += Math.sign(diff) * step;

      facingDir = diff >= 0 ? 1 : -1;

      if (time - walkAnimTs > 155) {
        walkAnimTs = time;
        walkStep4 = (walkStep4 + 1) % 4;
      }

      const cur = pathSamples[Math.max(0, Math.min(pathSamples.length - 1, Math.floor(pathPos)))];

      const walkElapsedSec = (time - walkStartTs) / 1000;
      for (let i = 0; i < walkScript.length; i++) {
        const ws = walkScript[i];
        if (!walkScriptShown.has(i) && walkElapsedSec >= ws.startSec) {
          walkScriptShown.add(i);
          if (ws.event) triggerRoadEvent(ws.event, cur);
          if (ws.text) showBubble(ws.who, ws.text);
        }
      }

      if (time - lastFootTs > 210) {
        lastFootTs = time;
        footprints.push({ x: Math.round(cur.x - 7), y: Math.round(cur.y + 1), life: 1 });
        footprints.push({ x: Math.round(cur.x + 7), y: Math.round(cur.y + 2), life: 1 });
        Sfx.stepSnow();
        snowPuffs.push({ x: cur.x - facingDir * 10, y: cur.y + 1, vx: -facingDir * 9, vy: -11, life: 1 });
        if (footprints.length > 52) footprints.splice(0, 2);
      }
    } else if (pendingNodeIdx !== null) {
      pathPos = targetPos;
      facingDir = 1;
      let needWait = false;
      if (activeBubble && activeBubble.text) {
        const typeMs = (activeBubble.text.length / TYPING_CPS) * 1000;
        const minDoneAt = activeBubble.startTs + typeMs + 1150;
        if (time < minDoneAt) {
          arrivalWaitUntil = minDoneAt;
          needWait = true;
        }
      }
      if (!needWait) {
        arrivalWaitUntil = 0;
        currentNodeIdx = pendingNodeIdx;
        const arrived = pendingNodeIdx;
        pendingNodeIdx = null;
        walkScript = [];
        spawnHearts(nodes[arrived].x, nodes[arrived].y, 6);
        if (arrived === BDAY_MONTH - 1) Sfx.birthdayChime(); else Sfx.chestOpen();
        spawnChestBurst(nodes[arrived].x, nodes[arrived].y);
        triggerZoneBanner(arrived);
        updateCtaButton();
        openNode(arrived);
      }
    } else {
      const anyModalOpen =
        !monthModal.classList.contains('hidden') ||
        !polaroidModal.classList.contains('hidden') ||
        !finalModal.classList.contains('hidden') ||
        !finalLockModal.classList.contains('hidden') ||
        !letterModal.classList.contains('hidden');
      if (!anyModalOpen && time - lastActionTs > 12000) {
        lastActionTs = time;
        const idles = CONFIG.idlePhrases || [];
        if (idles.length) {
          const line = idles[idlePhraseCursor % idles.length];
          idlePhraseCursor++;
          showBubble(line.who, line.text, 3600);
        }
      }
    }

    const sIdx = Math.max(0, Math.min(pathSamples.length - 1, Math.round(pathPos)));
    const anchor = pathSamples[sIdx] || { x: START_X, y: roadBaseY };

    if (!isDraggingCam) {
      const leadRatio = isMobile ? 0.34 : 0.32;
      const targetCam = clampCam(anchor.x - bufW * leadRatio + manualCamOffset);
      const camLerp = 1 - Math.exp(-5.8 * dtSec);
      camX += (targetCam - camX) * camLerp;
    }

    // 2. Рисуем кэшированный пиксельный мир на bufCanvas
    PixelArt.drawParallaxBackdrop(bufCtx, bufW, bufH, horizonY, camX, WORLD_W, time);

    if (bridgePos.x - camX > -60 && bridgePos.x - camX < bufW + 60) {
      PixelArt.drawCreekAndBridge(bufCtx, bridgePos.x - camX, bridgePos.y, horizonY, bufH, time);
    }

    const pond = props.find(p => p.type === 'pond');
    if (pond && pond.x - camX > -40 && pond.x - camX < bufW + 40) {
      PixelArt.drawIcePond(bufCtx, pond.x - camX, pond.y, time);
    }

    PixelArt.drawRoad(bufCtx, pathSamples, camX, bufW, getRoadLitLimit());

    for (let i = footprints.length - 1; i >= 0; i--) {
      const fp = footprints[i];
      fp.life -= 0.11 * dtSec;
      if (fp.life <= 0) { footprints.splice(i, 1); continue; }
      const fx = Math.round(fp.x - camX);
      if (fx < -4 || fx > bufW + 4) continue;
      bufCtx.fillStyle = fp.life > 0.5 ? '#828da8' : '#adb6c9';
      bufCtx.fillRect(fx, fp.y, 2, 1);
    }

    const cabin = props.find(p => p.type === 'cabin');
    if (cabin && Math.abs(cabin.x - camX - bufW / 2) < bufW && time - lastSmokeTs > 380) {
      lastSmokeTs = time;
      smokePuffs.push({ x: cabin.x + 7, y: cabin.y - 25, life: 1 });
    }

    const lightSources = [];
    const nextIdx = getNextUnvisited();
    const queue = [];
    const animAlt = Math.floor(time / 460) % 2 === 0;
    const flickSlow = 0.88 + 0.12 * Math.sin(time * 0.005);
    const flickFire = 0.82 + 0.18 * Math.sin(time * 0.016) * Math.cos(time * 0.009);

    for (const p of props) {
      if (p.type === 'pond') continue;
      const sx = p.x - camX;
      if (sx < -44 || sx > bufW + 44) continue;

      if (p.type === 'campfire' && time - lastEmberTs > 120) {
        campfireEmbers.push({
          x: p.x + (Math.random() - 0.5) * 6,
          y: p.y - 6,
          vx: (Math.random() - 0.5) * 12,
          vy: -16 - Math.random() * 14,
          life: 1
        });
      }

      queue.push({
        y: p.y,
        draw: () => {
          if (p.type === 'cabin') {
            PixelArt.drawGlow(bufCtx, 'cabin', sx - 4, p.y - 4, flickSlow);
            PixelArt.drawStamp(bufCtx, animAlt ? 'cabin_1' : 'cabin_2', sx, p.y);
            lightSources.push({ x: sx - 4, y: p.y - 6, r: 44, rgb: [255, 206, 108], a: 0.22 * flickSlow });
          } else if (p.type === 'lamp') {
            PixelArt.drawGlow(bufCtx, 'lamp_top', sx, p.y - 16, flickSlow);
            PixelArt.drawGlow(bufCtx, 'lamp_ground', sx, p.y + 1, flickSlow);
            PixelArt.drawStamp(bufCtx, 'lamp', sx, p.y);
            lightSources.push({ x: sx, y: p.y - 16, r: 36, rgb: [255, 224, 134], a: 0.25 * flickSlow });
            lightSources.push({ x: sx, y: p.y + 2, r: 32, rgb: [255, 206, 114], a: 0.14 * flickSlow });
          } else if (p.type === 'campfire') {
            PixelArt.drawGlow(bufCtx, 'fire', sx, p.y - 4, flickFire);
            PixelArt.drawStamp(bufCtx, animAlt ? 'campfire_1' : 'campfire_2', sx, p.y);
            lightSources.push({ x: sx, y: p.y - 5, r: 38, rgb: [255, 146, 60], a: 0.28 * flickFire });
          } else if (p.type === 'pumpkin') {
            PixelArt.drawGlow(bufCtx, 'pumpkin', sx, p.y - 4, flickFire);
            PixelArt.drawStamp(bufCtx, 'pumpkin', sx, p.y);
            lightSources.push({ x: sx, y: p.y - 4, r: 22, rgb: [255, 174, 68], a: 0.22 * flickFire });
          } else if (p.type === 'xmas') {
            PixelArt.drawGlow(bufCtx, 'xmas', sx, p.y - 10, flickSlow);
            PixelArt.drawStamp(bufCtx, animAlt ? 'xmas_1' : 'xmas_2', sx, p.y);
            lightSources.push({ x: sx, y: p.y - 12, r: 42, rgb: [255, 220, 122], a: 0.22 * flickSlow });
          } else if (p.type === 'arch') {
            PixelArt.drawGlow(bufCtx, 'arch', sx, p.y - 14, flickSlow);
            PixelArt.drawStamp(bufCtx, animAlt ? 'arch_1' : 'arch_2', sx, p.y);
            lightSources.push({ x: sx, y: p.y - 14, r: 46, rgb: [255, 224, 132], a: 0.18 * flickSlow });
          } else if (p.type === 'cat') {
            const cLift = p.bounceUntil && time < p.bounceUntil ? -Math.round(Math.sin(((p.bounceUntil - time) / 340) * Math.PI) * 6) : 0;
            PixelArt.drawStamp(bufCtx, animAlt ? 'cat_1' : 'cat_2', sx, p.y + cLift);
            PixelArt.drawPetName(bufCtx, 'Ноля', sx, p.y - 12 + cLift, '#ffe0a3');
          } else if (p.type === 'garland') {
            PixelArt.drawStamp(bufCtx, animAlt ? 'garland_1' : 'garland_2', sx, p.y);
            lightSources.push({ x: sx, y: p.y - 6, r: 26, rgb: [255, 214, 130], a: 0.13 * flickSlow });
          } else if (p.type === 'bday_bouquet') {
            const lift = p.bounceUntil && time < p.bounceUntil ? -Math.round(Math.sin(((p.bounceUntil - time) / 340) * Math.PI) * 5) : 0;
            PixelArt.drawGlow(bufCtx, 'bday', sx, p.y - 8, flickSlow);
            PixelArt.drawStamp(bufCtx, 'bday_bouquet', sx, p.y + lift);
            lightSources.push({ x: sx, y: p.y - 8, r: 30, rgb: [255, 148, 186], a: 0.22 * flickSlow });
          } else if (p.type === 'bday_cake') {
            const lift = p.bounceUntil && time < p.bounceUntil ? -Math.round(Math.sin(((p.bounceUntil - time) / 340) * Math.PI) * 5) : 0;
            PixelArt.drawGlow(bufCtx, 'bday', sx, p.y - 9, flickFire);
            PixelArt.drawStamp(bufCtx, animAlt ? 'bday_cake_1' : 'bday_cake_2', sx, p.y + lift);
            lightSources.push({ x: sx, y: p.y - 10, r: 30, rgb: [255, 224, 134], a: 0.24 * flickFire });
          } else {
            const lift = p.bounceUntil && time < p.bounceUntil ? -Math.round(Math.sin(((p.bounceUntil - time) / 340) * Math.PI) * 5) : 0;
            PixelArt.drawStamp(bufCtx, p.type, sx, p.y + lift);
          }
        }
      });
    }
    if (time - lastEmberTs > 120) lastEmberTs = time;

    nodes.forEach((node, idx) => {
      if (!node.isFinal && isMonthSkipped(idx)) return;
      const sx = node.x - camX;
      if (sx < -36 || sx > bufW + 36) return;
      queue.push({
        y: node.y,
        draw: () => {
          if (node.isFinal) {
            const finReady = allActiveVisited();
            PixelArt.drawFinalGift(bufCtx, sx, node.y, finReady, hoveredIdx === idx, time);
            if (finReady) {
              lightSources.push({ x: sx, y: node.y - 10, r: 54, rgb: [255, 118, 152], a: 0.30 * flickSlow });
            }
          } else {
            const b = mediaStore ? mediaStore.months[idx + 1] : null;
            const isNextNode = idx === nextIdx;
            PixelArt.drawCheckpoint(bufCtx, sx, node.y, node, {
              visited: visited.has(idx),
              hovered: hoveredIdx === idx,
              isNext: isNextNode,
              locked: STRICT_ORDER && !visited.has(idx) && !isNextNode,
              photoCount: b && !b.isDemo ? b.items.length : 0,
              hasVoice: Boolean(b && b.voice && b.voice.url),
              isReal: Boolean(b && !b.isDemo && b.items.length > 0)
            }, time);
            if (isNextNode) {
              lightSources.push({ x: sx, y: node.y - 6, r: 34, rgb: [255, 214, 102], a: 0.20 * flickSlow });
            }
          }
        }
      });
    });

    const zScreenX = anchor.x - camX - 8;
    const zScreenY = anchor.y + 1;
    const uScreenX = anchor.x - camX + 8;
    const uScreenY = anchor.y + 2;

    const zSlipY = (zhenyaSlipUntil > time)
      ? -Math.round(Math.sin(((zhenyaSlipUntil - time) / 520) * Math.PI) * 7)
      : 0;
    queue.push({
      y: zScreenY,
      draw: () => PixelArt.drawCharacter(bufCtx, 'zhenya', zScreenX, zScreenY, facingDir, walkStep4, isWalking, time, -13, zSlipY)
    });

    if (roadRunner) {
      roadRunner.x += roadRunner.vx * dtSec;
      roadRunner.hopPhase += dtSec * 12;
      const rx = roadRunner.x - camX;
      if ((roadRunner.vx < 0 && rx < -28) || (roadRunner.vx > 0 && rx > bufW + 28)) {
        roadRunner = null;
      } else {
        const rr = roadRunner;
        queue.push({
          y: rr.y,
          draw: () => {
            const hop = rr.kind === 'bunny' ? -Math.round(Math.abs(Math.sin(rr.hopPhase)) * 5) : (Math.sin(rr.hopPhase) > 0.3 ? -1 : 0);
            const spName = rr.kind === 'bunny'
              ? (hop < -2 ? 'bunny_2' : 'bunny_1')
              : (Math.floor(rr.hopPhase) % 2 === 0 ? 'cat_1' : 'cat_2');
            PixelArt.drawStamp(bufCtx, spName, rx, rr.y + hop, rr.dir > 0);
            if (rr.kind === 'nolya') {
              PixelArt.drawPetName(bufCtx, 'Ноля', rx, rr.y - 12 + hop, '#ffe0a3');
            }
          }
        });
      }
    }
    queue.push({
      y: uScreenY,
      draw: () => PixelArt.drawCharacter(bufCtx, 'ulyana', uScreenX, uScreenY, facingDir, (walkStep4 + 2) % 4, isWalking, time, 18)
    });

    queue.sort((a, b) => a.y - b.y);
    queue.forEach(q => q.draw());

    if (chestFlash.life > 0) {
      chestFlash.life = Math.max(0, chestFlash.life - 1.8 * dtSec);
      lightSources.push({ x: chestFlash.x - camX, y: chestFlash.y, r: 58, rgb: [255, 232, 138], a: 0.42 * chestFlash.life });
    }

    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx * dtSec;
      sp.y += sp.vy * dtSec;
      sp.vy += 45 * dtSec;
      sp.life -= 1.25 * dtSec;
      if (sp.life <= 0) { sparkles.splice(i, 1); continue; }
      bufCtx.globalAlpha = Math.max(0, sp.life);
      bufCtx.fillStyle = sp.color;
      bufCtx.fillRect(Math.round(sp.x - camX), Math.round(sp.y), sp.life > 0.45 ? 2 : 1, sp.life > 0.45 ? 2 : 1);
      bufCtx.globalAlpha = 1;
    }

    for (let i = campfireEmbers.length - 1; i >= 0; i--) {
      const em = campfireEmbers[i];
      em.x += (em.vx + Math.sin(time * 0.01 + i) * 6) * dtSec;
      em.y += em.vy * dtSec;
      em.life -= 0.9 * dtSec;
      if (em.life <= 0) { campfireEmbers.splice(i, 1); continue; }
      bufCtx.fillStyle = em.life > 0.5 ? '#ffe878' : '#ff7b33';
      bufCtx.fillRect(Math.round(em.x - camX), Math.round(em.y), 1, 1);
    }

    for (let i = snowPuffs.length - 1; i >= 0; i--) {
      const sp = snowPuffs[i];
      sp.x += sp.vx * dtSec;
      sp.y += sp.vy * dtSec;
      sp.life -= 2.1 * dtSec;
      if (sp.life <= 0) { snowPuffs.splice(i, 1); continue; }
      bufCtx.fillStyle = sp.life > 0.5 ? '#ffffff' : 'rgba(235,240,250,0.55)';
      bufCtx.fillRect(Math.round(sp.x - camX), Math.round(sp.y), 2, 2);
    }

    for (let i = smokePuffs.length - 1; i >= 0; i--) {
      const s = smokePuffs[i];
      s.y -= 8.5 * dtSec;
      s.x += Math.sin(time * 0.002 + i) * 5 * dtSec;
      s.life -= 0.52 * dtSec;
      if (s.life <= 0) { smokePuffs.splice(i, 1); continue; }
      bufCtx.fillStyle = s.life > 0.5 ? '#eef2fa' : 'rgba(230,235,245,0.45)';
      bufCtx.fillRect(Math.round(s.x - camX), Math.round(s.y), s.life > 0.4 ? 3 : 2, 2);
    }

    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.x += h.vx * dtSec;
      h.y += h.vy * dtSec;
      h.life -= 1.0 * dtSec;
      if (h.life <= 0) { hearts.splice(i, 1); continue; }
      const hx = Math.round(h.x - camX), hy = Math.round(h.y);
      bufCtx.globalAlpha = Math.max(0, h.life);
      bufCtx.fillStyle = '#ff5470';
      bufCtx.fillRect(hx - 1, hy, 1, 1);
      bufCtx.fillRect(hx + 1, hy, 1, 1);
      bufCtx.fillRect(hx - 2, hy + 1, 5, 1);
      bufCtx.fillRect(hx - 1, hy + 2, 3, 1);
      bufCtx.fillRect(hx, hy + 3, 1, 1);
      bufCtx.globalAlpha = 1;
    }

    if (fallingSnowClump) {
      fallingSnowClump.y += 95 * dtSec;
      const fx = Math.round(fallingSnowClump.x - camX);
      const fy = Math.round(fallingSnowClump.y);
      bufCtx.fillStyle = '#ffffff';
      bufCtx.fillRect(fx - 2, fy - 2, 5, 4);
      bufCtx.fillStyle = '#c8d4e8';
      bufCtx.fillRect(fx - 1, fy + 1, 3, 1);
      if (fallingSnowClump.y >= fallingSnowClump.targetY) {
        zhenyaSlipUntil = time + 260;
        for (let k = 0; k < 10; k++) {
          snowPuffs.push({
            x: fallingSnowClump.x + (Math.random() - 0.5) * 8,
            y: fallingSnowClump.targetY,
            vx: (Math.random() - 0.5) * 34,
            vy: -16 - Math.random() * 14,
            life: 1
          });
        }
        fallingSnowClump = null;
      }
    }

    if (specialStar) {
      specialStar.x += specialStar.vx * dtSec;
      specialStar.y += specialStar.vy * dtSec;
      specialStar.life -= 0.72 * dtSec;
      if (specialStar.life <= 0) {
        specialStar = null;
      } else {
        const sx = Math.round(specialStar.x), sy = Math.round(specialStar.y);
        bufCtx.globalAlpha = Math.max(0, specialStar.life);
        bufCtx.fillStyle = '#ffffff';
        bufCtx.fillRect(sx, sy, 3, 3);
        bufCtx.fillStyle = '#ffe878';
        bufCtx.fillRect(sx - 5, sy - 2, 5, 2);
        bufCtx.fillStyle = 'rgba(255, 224, 130, 0.55)';
        bufCtx.fillRect(sx - 12, sy - 4, 7, 1);
        bufCtx.fillStyle = 'rgba(255, 224, 130, 0.25)';
        bufCtx.fillRect(sx - 19, sy - 6, 7, 1);
        bufCtx.globalAlpha = 1;
        lightSources.push({ x: sx, y: sy, r: 22, rgb: [255, 236, 150], a: 0.35 * specialStar.life });
      }
    }

    if (!introActive && !pwaActive && activeBubble && activeBubble.text) {
      if (!activeBubble.startTs) activeBubble.startTs = time;
      const elapsedSec = Math.max(0, (time - activeBubble.startTs) / 1000);
      const totalChars = activeBubble.text.length;
      const typedChars = Math.min(totalChars, Math.floor(elapsedSec * TYPING_CPS) + 1);
      const typingDoneMs = (totalChars / TYPING_CPS) * 1000;
      const expired = activeBubble.holdMs > 0 && (time - activeBubble.startTs) > (typingDoneMs + activeBubble.holdMs);

      if (!expired) {
        if (typedChars > activeBubble.lastBlipChar && typedChars <= totalChars) {
          const ch = activeBubble.text[typedChars - 1];
          if (ch && ch !== ' ' && (typedChars % 2 === 1)) Sfx.voiceBlip(activeBubble.who);
          activeBubble.lastBlipChar = typedChars;
        }
        const visibleText = activeBubble.text.slice(0, typedChars);
        const speakerX = activeBubble.who === 'ulyana' ? uScreenX : zScreenX;
        PixelArt.drawSpeechBubble(
          bufCtx,
          visibleText,
          speakerX,
          anchor.y - 36,
          isMobile ? 190 : 232,
          activeBubble.who
        );
      }
    }

    // 3. Nearest-neighbor перенос пиксельного буфера на полный экран
    const cw = mapCanvas.width;
    const ch = mapCanvas.height;
    const scaleX = cw / bufW;
    const scaleY = ch / bufH;
    mapCtx.imageSmoothingEnabled = false;
    mapCtx.clearRect(0, 0, cw, ch);
    mapCtx.drawImage(bufCanvas, 0, 0, bufW, bufH, 0, 0, cw, ch);

    // 4. Гладкий 60 FPS слой освещения, эффектов и 3-слойного снега поверх пикселей
    mapCtx.save();
    mapCtx.globalCompositeOperation = 'lighter';

    const moonGrad = mapCtx.createRadialGradient(cw * 0.83, ch * 0.10, 0, cw * 0.83, ch * 0.10, Math.max(cw, ch) * 0.42);
    moonGrad.addColorStop(0, 'rgba(180, 212, 255, 0.11)');
    moonGrad.addColorStop(0.5, 'rgba(140, 185, 255, 0.04)');
    moonGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    mapCtx.fillStyle = moonGrad;
    mapCtx.fillRect(0, 0, cw, ch);

    for (const ls of lightSources) {
      drawLightBloom(mapCtx, ls.x * scaleX, ls.y * scaleY, ls.r * scaleX, ls.rgb[0], ls.rgb[1], ls.rgb[2], ls.a);
    }
    mapCtx.restore();

    if (time - lastWispTs > 2800 && windWisps.length < 3) {
      lastWispTs = time;
      windWisps.push({
        x: cw + 80,
        y: ch * (0.36 + Math.random() * 0.48),
        len: 70 + Math.random() * 110,
        speed: 220 + Math.random() * 140,
        alpha: 0.14 + Math.random() * 0.1
      });
    }
    for (let i = windWisps.length - 1; i >= 0; i--) {
      const ww = windWisps[i];
      ww.x -= ww.speed * dtSec;
      if (ww.x + ww.len < -20) { windWisps.splice(i, 1); continue; }
      const wg = mapCtx.createLinearGradient(ww.x, ww.y, ww.x + ww.len, ww.y);
      wg.addColorStop(0, 'rgba(235, 244, 255, 0)');
      wg.addColorStop(0.5, `rgba(235, 244, 255, ${ww.alpha.toFixed(2)})`);
      wg.addColorStop(1, 'rgba(235, 244, 255, 0)');
      mapCtx.fillStyle = wg;
      mapCtx.fillRect(ww.x, ww.y, ww.len, 2);
    }

    const camCenterX = camX + bufW / 2;
    const seasonIdx = Math.max(0, Math.min(12, Math.floor((camCenterX - FIRST_STATION_X + 110) / STATION_GAP)));
    if (isDraggingCam) triggerZoneBanner(seasonIdx);
    const windPush = isWalking ? -facingDir * 24 : 0;

    for (let i = 0; i < hdFlakes.length; i++) {
      const f = hdFlakes[i];
      if (seasonIdx >= 5 && seasonIdx <= 7 && f.layer === 2) {
        f.x += (Math.sin(time * 0.0018 + f.phase) * 28 + windPush * 0.4) * dtSec;
        f.y += Math.cos(time * 0.0014 + f.phase) * 20 * dtSec;
        if (f.y < ch * 0.3) f.y = ch * 0.35 + Math.random() * ch * 0.5;
        if (f.y > ch - 20) f.y = ch - 30;
        if (f.x < -10) f.x = cw + 10;
        if (f.x > cw + 10) f.x = -10;
        const glow = 0.45 + 0.55 * Math.sin(time * 0.005 + f.phase);
        mapCtx.fillStyle = `rgba(255, 232, 118, ${(glow * 0.32).toFixed(2)})`;
        mapCtx.fillRect(f.x - 4, f.y - 4, 11, 11);
        mapCtx.fillStyle = `rgba(255, 246, 178, ${glow.toFixed(2)})`;
        mapCtx.fillRect(f.x, f.y, 3, 3);
      } else {
        f.y += f.vy * dtSec;
        f.x += (f.vx + Math.sin(time * 0.0015 + f.phase) * 18 + windPush * (0.4 + f.layer * 0.35)) * dtSec;
        if (f.y > ch + 6) { f.y = -6; f.x = Math.random() * cw; }
        if (f.x < -8) f.x = cw + 6;
        if (f.x > cw + 8) f.x = -6;

        if ((seasonIdx === 4 || time < petalBurstUntil) && (f.layer === 2 || (time < petalBurstUntil && f.layer === 1))) {
          mapCtx.fillStyle = 'rgba(255, 194, 218, 0.88)';
        } else if ((seasonIdx === 8 || seasonIdx === 9) && f.layer === 2) {
          mapCtx.fillStyle = (i & 1) === 0 ? 'rgba(242, 138, 54, 0.88)' : 'rgba(248, 198, 72, 0.88)';
        } else {
          const al = f.layer === 0 ? 0.38 : (f.layer === 1 ? 0.65 : 0.9);
          mapCtx.fillStyle = `rgba(248, 252, 255, ${al})`;
        }
        mapCtx.fillRect(f.x, f.y, f.size, f.size);
      }
    }

    const vig = mapCtx.createRadialGradient(cw * 0.5, ch * 0.52, Math.min(cw, ch) * 0.36, cw * 0.5, ch * 0.52, Math.max(cw, ch) * 0.78);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(8, 10, 22, 0.38)');
    mapCtx.fillStyle = vig;
    mapCtx.fillRect(0, 0, cw, ch);

    requestAnimationFrame(renderGame);
  }

  buildWorld();
  renderHudGrid();
  window.addEventListener('resize', () => {
    buildWorld();
    HeartFinale.handleResize();
  });

  requestAnimationFrame(renderGame);
})();
