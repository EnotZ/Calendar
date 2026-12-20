(() => {
  const CONFIG = window.SITE_CONFIG || {
    year: 2026,
    names: 'Ульяна и Женя',
    showDemoWhenEmpty: true,
    greetingBubble: 'Пойдём вспоминать наш год?',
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
  const BG_VOL = typeof CONFIG.bgMusicVolume === 'number' ? Math.max(0.05, Math.min(1, CONFIG.bgMusicVolume)) : 0.42;
  const BG_DUCK_VOL = typeof CONFIG.bgMusicDuckVolume === 'number' ? Math.max(0, Math.min(BG_VOL, CONFIG.bgMusicDuckVolume)) : 0.08;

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

  // Пиксельные стикеры для углов мини-полароидов в календаре (как на видео 00:10)
  const STICKER_SVGS = [
    // Красное сердце
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 8" shape-rendering="crispEdges"><rect x="1" y="0" width="2" height="1" fill="#18141c"/><rect x="6" y="0" width="2" height="1" fill="#18141c"/><rect x="0" y="1" width="4" height="3" fill="#18141c"/><rect x="5" y="1" width="4" height="3" fill="#18141c"/><rect x="1" y="4" width="7" height="2" fill="#18141c"/><rect x="2" y="6" width="5" height="1" fill="#18141c"/><rect x="3" y="7" width="3" height="1" fill="#18141c"/><rect x="1" y="1" width="2" height="2" fill="#ff5470"/><rect x="6" y="1" width="2" height="2" fill="#e63758"/><rect x="2" y="2" width="5" height="2" fill="#e63758"/><rect x="3" y="4" width="3" height="2" fill="#e63758"/><rect x="4" y="6" width="1" height="1" fill="#e63758"/><rect x="1" y="1" width="1" height="1" fill="#ffc4d0"/></svg>`),
    // Золотая звёздочка
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><rect x="4" y="0" width="1" height="9" fill="#ffcb3c"/><rect x="0" y="4" width="9" height="1" fill="#ffcb3c"/><rect x="2" y="2" width="5" height="5" fill="#ffcb3c"/><rect x="3" y="3" width="3" height="3" fill="#fff4a8"/><rect x="4" y="4" width="1" height="1" fill="#ffffff"/></svg>`),
    // Голубая снежинка
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9" shape-rendering="crispEdges"><rect x="4" y="0" width="1" height="9" fill="#5cc2f2"/><rect x="0" y="4" width="9" height="1" fill="#5cc2f2"/><rect x="2" y="2" width="1" height="1" fill="#5cc2f2"/><rect x="6" y="2" width="1" height="1" fill="#5cc2f2"/><rect x="2" y="6" width="1" height="1" fill="#5cc2f2"/><rect x="6" y="6" width="1" height="1" fill="#5cc2f2"/><rect x="3" y="3" width="3" height="3" fill="#c7eeff"/><rect x="4" y="4" width="1" height="1" fill="#ffffff"/></svg>`),
    // Розовый бантик
    "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 6" shape-rendering="crispEdges"><rect x="0" y="1" width="9" height="4" fill="#18141c"/><rect x="1" y="2" width="2" height="2" fill="#ff85a2"/><rect x="6" y="2" width="2" height="2" fill="#ff85a2"/><rect x="4" y="2" width="1" height="2" fill="#ffd44d"/><rect x="2" y="1" width="1" height="1" fill="#ffc4d6"/><rect x="6" y="1" width="1" height="1" fill="#ffc4d6"/></svg>`)
  ];

  // Безопасные маршруты (не перекрываются верхним левым HUD-блоком!)
  const DESKTOP_POINTS = [
    [0.10, 0.72], [0.23, 0.77], [0.36, 0.67], [0.50, 0.76],
    [0.64, 0.68], [0.78, 0.75], [0.89, 0.61], [0.74, 0.50],
    [0.57, 0.54], [0.40, 0.48], [0.27, 0.39], [0.48, 0.35],
    [0.77, 0.32] // Финал рядом с уютным домиком!
  ];

  const MOBILE_POINTS = [
    [0.24, 0.80], [0.74, 0.76], [0.26, 0.69], [0.74, 0.64],
    [0.26, 0.58], [0.74, 0.52], [0.26, 0.46], [0.74, 0.41],
    [0.26, 0.35], [0.74, 0.30], [0.28, 0.25], [0.70, 0.21],
    [0.50, 0.16] // Финал сверху под домиком
  ];

  const VISITED_KEY = 'uj_2026_visited_v2';
  const VIEWED_DAYS_KEY = 'uj_2026_viewed_days_v1';

  // DOM
  const mapCanvas = document.getElementById('map-canvas');
  const mapCtx = mapCanvas.getContext('2d');
  // Низкоразрешённый пиксельный буфер (nearest-neighbor blit -> 100% crisp pixel art!)
  const bufCanvas = document.createElement('canvas');
  const bufCtx = bufCanvas.getContext('2d');

  const hudPanel = document.getElementById('hud-panel');
  const hudNames = document.getElementById('hud-names');
  const hudCollapseBtn = document.getElementById('hud-collapse-btn');
  const progressCountEl = document.getElementById('progress-count');
  const progressBarFill = document.getElementById('progress-bar-fill');
  const hudMonthsGrid = document.getElementById('hud-months-grid');

  const musicBtn = document.getElementById('music-btn');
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
  const prevMonthBtn = document.getElementById('prev-month-btn');
  const nextMonthBtn = document.getElementById('next-month-btn');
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

  // Подставляем тексты из config.js
  hudNames.textContent = CONFIG.names || 'Ульяна и Женя';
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
    try {
      localStorage.setItem(key, JSON.stringify([...setObj]));
    } catch (_) {}
  }

  let visited = safeLoadSet(VISITED_KEY);
  // Совместимость со старым ключом прогресса если человек уже тыкал
  if (visited.size === 0) {
    try {
      const legacy = JSON.parse(localStorage.getItem('uj_2026_visited_v1') || '[]');
      if (Array.isArray(legacy)) legacy.forEach(n => visited.add(n));
    } catch (_) {}
  }
  let viewedDays = safeLoadSet(VIEWED_DAYS_KEY);

  let mediaStore = null;
  let openMonthIdx = -1;
  let activeDayItems = [];
  let activeSlideIdx = 0;

  // Параметры пиксельного буфера
  let bufW = 480;
  let bufH = 270;
  let horizonY = 48;
  let isMobile = false;

  let nodes = [];
  let pathSamples = [];
  let props = [];
  let currentNodeIdx = 0;
  let pathPos = 0;
  let targetPos = 0;
  let pendingNodeIdx = null;
  let facingDir = 1;
  let walkFrame = 0;
  let walkTimer = 0;
  let hoveredIdx = -1;
  let bubbleText = CONFIG.greetingBubble || 'Пойдём вспоминать наш год?';
  let bubbleUntil = 0; // 0 = постоянно пока не начнём идти

  const footprints = [];
  const hearts = [];
  const flakes = [];
  const smokePuffs = [];
  let lastSmokeTs = 0;

  // Голосовой плеер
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

  // =====================================
  // ФОНОВАЯ МУЗЫКА (своя mp3 или 8-битная зимняя шкатулка!)
  // =====================================
  const BgMusic = (() => {
    let wantPlaying = false;
    let userMuted = false;
    let hasRealTrack = false;
    let isDucked = false;
    let fadeRaf = null;

    let synthMaster = null;
    let synthTimer = null;
    let step = 0;
    const MELODY = [
      659.25, 0, 783.99, 659.25, 587.33, 523.25, 0, 587.33,
      659.25, 0, 880.00, 783.99, 659.25, 0, 587.33, 0,
      523.25, 0, 659.25, 587.33, 523.25, 440.00, 0, 523.25,
      587.33, 0, 493.88, 392.00, 523.25, 0, 0, 0
    ];
    const BASS = [
      174.61, 174.61, 196.00, 196.00, 146.83, 146.83, 130.81, 130.81
    ];

    function updateUi() {
      musicBtn.classList.toggle('is-playing', wantPlaying);
      musicBtn.classList.toggle('is-ducked', wantPlaying && isDucked);
      musicBtn.setAttribute('aria-pressed', String(wantPlaying));
      finalMusicBtn.classList.toggle('is-playing', wantPlaying);
      finalMusicBtn.setAttribute('aria-pressed', String(wantPlaying));
      finalMusicBtn.textContent = wantPlaying ? (isDucked ? '♫ ТИШЕ' : '♫ ПАУЗА') : '♫ МУЗЫКА';
    }

    function stopFade() {
      if (fadeRaf) { cancelAnimationFrame(fadeRaf); fadeRaf = null; }
    }

    function fadeHtmlAudio(targetVol, durationMs = 360) {
      stopFade();
      const startVol = Number.isFinite(bgAudio.volume) ? bgAudio.volume : BG_VOL;
      const clamped = Math.max(0, Math.min(1, targetVol));
      if (durationMs <= 0 || Math.abs(clamped - startVol) < 0.005) {
        bgAudio.volume = clamped;
        return;
      }
      const startTime = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        bgAudio.volume = startVol + (clamped - startVol) * t;
        if (t < 1) fadeRaf = requestAnimationFrame(tick);
        else fadeRaf = null;
      };
      fadeRaf = requestAnimationFrame(tick);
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
      if (!wantPlaying || hasRealTrack) return;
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
      if (synthMaster && sharedAudioCtx) fadeSynth(0.0001, 0.25);
    }

    function startChip() {
      stopChip();
      if (!ensureMaster()) return;
      fadeSynth(isDucked ? (demoPlaying ? 0.0001 : 0.12) : 0.72, 0.4);
      playChipTick();
      synthTimer = setInterval(playChipTick, 360);
    }

    function start(notify = false) {
      wantPlaying = true;
      userMuted = false;
      if (hasRealTrack && bgAudio.src) {
        stopChip();
        bgAudio.volume = 0.01;
        bgAudio.play().then(() => {
          fadeHtmlAudio(isDucked ? BG_DUCK_VOL : BG_VOL, 600);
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

    function stop(byUser = true) {
      wantPlaying = false;
      if (byUser) userMuted = true;
      stopFade();
      stopChip();
      bgAudio.pause();
      updateUi();
    }

    function toggle() {
      if (wantPlaying) stop(true);
      else start(true);
    }

    function attachSource(bgMeta) {
      const wasPlaying = wantPlaying;
      const newUrl = bgMeta && bgMeta.url ? bgMeta.url : '';
      if (newUrl && bgAudio.getAttribute('data-url') === newUrl) return;
      bgAudio.pause();
      bgAudio.removeAttribute('src');
      bgAudio.removeAttribute('data-url');
      stopChip();
      if (newUrl) {
        hasRealTrack = true;
        bgAudio.src = newUrl;
        bgAudio.setAttribute('data-url', newUrl);
        bgAudio.load();
        if (wasPlaying) start(false);
      } else {
        hasRealTrack = false;
        if (wasPlaying) startChip();
      }
      updateUi();
    }

    function setDucked(duck) {
      isDucked = Boolean(duck);
      if (!wantPlaying) { updateUi(); return; }
      if (hasRealTrack) fadeHtmlAudio(isDucked ? BG_DUCK_VOL : BG_VOL, isDucked ? 240 : 480);
      else fadeSynth(isDucked ? (demoPlaying ? 0.0001 : 0.12) : 0.72, 0.28);
      updateUi();
    }

    function autoStartIfAllowed() {
      if (!CONFIG.autoStartMusicOnFinale || wantPlaying || userMuted) return;
      start(false);
    }

    updateUi();
    return { toggle, attachSource, setDucked, autoStartIfAllowed };
  })();

  function syncDucking() {
    const voiceActive = !voiceAudio.paused && !voiceAudio.ended;
    const videoActive = !polVideo.paused && !polVideo.ended && !polVideo.classList.contains('hidden');
    BgMusic.setDucked(voiceActive || demoPlaying || videoActive);
  }

  musicBtn.addEventListener('click', () => BgMusic.toggle());
  finalMusicBtn.addEventListener('click', () => BgMusic.toggle());

  // Сворачивание HUD-карточки (удобно на телефоне)
  let hudCollapsed = window.innerWidth < 640;
  function applyHudCollapse() {
    hudPanel.classList.toggle('is-collapsed', hudCollapsed);
    hudCollapseBtn.textContent = hudCollapsed ? '▼' : '▲';
    hudCollapseBtn.setAttribute('aria-expanded', String(!hudCollapsed));
  }
  hudCollapseBtn.addEventListener('click', () => {
    hudCollapsed = !hudCollapsed;
    applyHudCollapse();
  });
  applyHudCollapse();

  // =====================================
  // ПРОГРЕСС И СЕТКА МЕСЯЦЕВ В HUD
  // =====================================
  function getNextUnvisited() {
    for (let i = 0; i < 12; i++) {
      if (!visited.has(i)) return i;
    }
    return 12;
  }

  function renderHudGrid() {
    progressCountEl.textContent = `${visited.size}/12`;
    progressBarFill.style.width = `${Math.round((visited.size / 12) * 100)}%`;

    const nextIdx = getNextUnvisited();
    hudMonthsGrid.innerHTML = '';
    MONTHS.forEach((m, idx) => {
      const btn = document.createElement('button');
      const b = mediaStore ? mediaStore.months[m.id] : null;
      const hasVoice = Boolean(b && b.voice && b.voice.url);
      btn.className = 'hud-m-btn' +
        (visited.has(idx) ? ' is-visited' : (idx === nextIdx ? ' is-next' : '')) +
        (hasVoice ? ' is-voice' : '');
      btn.textContent = m.shortName;
      btn.title = m.name;
      btn.addEventListener('click', () => walkToNode(idx));
      hudMonthsGrid.appendChild(btn);
    });

    // Обновляем нижнюю аркадную кнопку
    if (nextIdx >= 12) {
      ctaIcon.textContent = '★';
      ctaText.textContent = 'К ФИНАЛУ!';
      ctaBtn.classList.add('is-final');
    } else if (visited.size === 0) {
      ctaIcon.textContent = '▶';
      ctaText.textContent = `В ПУТЬ! ${MONTHS[0].shortName}`;
      ctaBtn.classList.remove('is-final');
    } else {
      ctaIcon.textContent = '★';
      ctaText.textContent = `ДАЛЬШЕ! ${MONTHS[nextIdx].shortName}`;
      ctaBtn.classList.remove('is-final');
    }
  }

  function markMonthVisited(idx) {
    const prev = visited.size;
    visited.add(idx);
    safeSaveSet(VISITED_KEY, visited);
    renderHudGrid();
    if (prev < 12 && visited.size === 12) {
      showToast('Все 12 месяцев открыты! Подарок разблокирован');
      spawnHearts(nodes[12].x, nodes[12].y - 10, 8);
    }
  }

  // =====================================
  // ГОЛОСОВОЙ ПЛЕЕР
  // =====================================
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

  // =====================================
  // НАСТОЛЬНЫЙ КАЛЕНДАРЬ НА СПИРАЛИ
  // =====================================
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
    prevMonthBtn.disabled = idx <= 0;
    nextMonthBtn.disabled = idx >= 11;

    monthTitle.textContent = `${info.name.toUpperCase()} ${YEAR}`;
    const customSub = (CONFIG.monthSubtitles && (CONFIG.monthSubtitles[mNum] || CONFIG.monthSubtitles[String(mNum)])) || '';
    monthSubtitle.textContent = customSub;
    monthSubtitle.classList.toggle('hidden', !customSub);

    setupVoiceForMonth(mNum, bucket);

    calendarGrid.innerHTML = '';
    const firstDayJs = new Date(YEAR, idx, 1).getDay();
    const leadEmpty = (firstDayJs + 6) % 7;
    const totalDays = MediaLoader.daysInMonth(YEAR, mNum);

    // Полные ряды по 7 дней (аккуратная прямоугольная сетка)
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
        const tilt = (((day * 17 + mNum * 5) % 9) - 4) * 1.1;

        cell.className = 'cal-day has-media' + (dayItems.length > 1 ? ' is-stack' : '');
        const numSpan = document.createElement('span');
        numSpan.className = 'cal-day-num';
        numSpan.textContent = day;
        cell.appendChild(numSpan);

        // Мини-полароид под углом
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

        // Пиксельный стикер на углу мини-полароида
        const sticker = document.createElement('img');
        sticker.className = 'px-sticker';
        sticker.src = STICKER_SVGS[(day + mNum) % STICKER_SVGS.length];
        sticker.alt = '';
        mini.appendChild(sticker);

        cell.appendChild(mini);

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
        cell.className = 'cal-day' + (isWeekend ? ' weekend' : '');
        cell.textContent = day;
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
  }

  prevMonthBtn.addEventListener('click', () => {
    if (openMonthIdx > 0) {
      currentNodeIdx = openMonthIdx - 1;
      pathPos = nodes[currentNodeIdx].sampleIdx;
      targetPos = pathPos;
      renderMonthCalendar(openMonthIdx - 1);
    }
  });
  nextMonthBtn.addEventListener('click', () => {
    if (openMonthIdx < 11) {
      currentNodeIdx = openMonthIdx + 1;
      pathPos = nodes[currentNodeIdx].sampleIdx;
      targetPos = pathPos;
      renderMonthCalendar(openMonthIdx + 1);
    }
  });

  // =====================================
  // ПОЛАРОИД НА ЖЁЛТОМ СКОТЧЕ
  // =====================================
  function renderPolaroidSlide() {
    const item = activeDayItems[activeSlideIdx];
    if (!item) return;
    const mInfo = MONTHS[item.month - 1];
    const dateObj = new Date(YEAR, item.month - 1, item.day);
    const weekday = WEEKDAYS_FULL[dateObj.getDay()];

    polCaption.textContent = item.caption || `Помнишь этот день?`;
    polDateLine.textContent = `${item.day} ${mInfo.gen}, ${weekday}`;
    polDemoTag.classList.toggle('hidden', !item.isDemo);
    polDoodle.textContent = item.day % 3 === 0 ? '★' : (item.day % 2 === 0 ? '♥' : '❄');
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

  function openPolaroid(items, startIdx = 0) {
    activeDayItems = items;
    activeSlideIdx = startIdx;
    const tilt = ((items[0].day * 11) % 5 - 2) * 0.65;
    polaroidCard.style.setProperty('--card-tilt', window.innerWidth < 680 ? '0deg' : `${tilt.toFixed(1)}deg`);
    renderPolaroidSlide();
    polaroidModal.classList.remove('hidden');
    polaroidModal.setAttribute('aria-hidden', 'false');
  }

  function closePolaroid() {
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

  // =====================================
  // ФИНАЛ: СЕРДЦЕ ИЗ БЕЛЫХ ПОЛАРОИДОВ НА ЧЁРНОМ НЕБЕ
  // =====================================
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

    function sampleHeartArcPoints(count, cx, cy, scale) {
      const dense = 720;
      const raw = [];
      let totalLen = 0;
      for (let i = 0; i <= dense; i++) {
        const t = (i / dense) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - 2.3;
        const x = cx + hx * scale;
        const y = cy + hy * scale;
        if (i > 0) totalLen += Math.hypot(x - raw[i - 1].x, y - raw[i - 1].y);
        raw.push({ x, y, s: totalLen });
      }
      const out = [];
      let cur = 0;
      for (let k = 0; k < count; k++) {
        const target = (k / count) * totalLen;
        while (cur < raw.length - 2 && raw[cur + 1].s < target) cur++;
        const a = raw[cur], b = raw[cur + 1];
        const frac = (target - a.s) / ((b.s - a.s) || 1);
        out.push({ x: a.x + (b.x - a.x) * frac, y: a.y + (b.y - a.y) * frac });
      }
      return out;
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
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.48;
      const colors = ['#ffcb3c', '#ff6b86', '#ffffff', '#ffd4a3'];
      for (let i = 0; i < 48; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.6 + Math.random() * 4.5;
        fxSparks.push({
          x: cx,
          y: cy,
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
      return { sw, sh, cardW, cardH, pts: sampleHeartArcPoints(count, sw / 2, sh / 2, scale) };
    }

    function build(replay = false) {
      clearTimers();
      heartStage.classList.remove('assembled');
      heartCardsLayer.innerHTML = '';
      activeCards = [];

      const mob = window.innerWidth < 640;
      const maxCards = mob ? (CONFIG.heartMaxCardsMobile || 24) : (CONFIG.heartMaxCardsDesktop || 34);
      const items = MediaLoader.pickHeartItems(mediaStore, maxCards);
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

      items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'heart-card';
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

        const ang = (i / items.length) * Math.PI * 2;
        const dist = Math.max(geom.sw, geom.sh) * 0.85;
        card.style.left = `${(geom.sw / 2 + Math.cos(ang) * dist).toFixed(1)}px`;
        card.style.top = `${(geom.sh / 2 + Math.sin(ang) * dist).toFixed(1)}px`;
        card.style.opacity = '0';

        const finalRot = ((i * 7) % 11 - 5) * 1.6;
        card.addEventListener('click', () => {
          const b = mediaStore ? mediaStore.months[item.month] : null;
          const stack = b && b.days[item.day] && b.days[item.day].length ? b.days[item.day] : [item];
          const found = Math.max(0, stack.findIndex(x => x.id === item.id));
          openPolaroid(stack, found);
        });

        heartCardsLayer.appendChild(card);
        activeCards.push({ el: card, rot: finalRot });

        const delay = (replay ? 40 : 65) + i * (mob ? 52 : 42);
        timers.push(setTimeout(() => {
          const pt = geom.pts[i];
          card.style.left = `${pt.x.toFixed(1)}px`;
          card.style.top = `${pt.y.toFixed(1)}px`;
          card.style.transform = `translate(-50%, -50%) scale(1) rotate(${finalRot.toFixed(1)}deg)`;
          card.style.opacity = '1';
        }, delay));
        timers.push(setTimeout(() => card.classList.add('is-landed'), delay + 1020));
      });

      const doneDelay = 70 + items.length * (mob ? 52 : 42) + 880;
      timers.push(setTimeout(() => {
        heartStage.classList.add('assembled');
        spawnBurst();
      }, doneDelay));
    }

    function open() {
      isOpen = true;
      fxSparks = [];
      resizeFx();
      finalModal.classList.remove('hidden');
      finalModal.setAttribute('aria-hidden', 'false');
      BgMusic.autoStartIfAllowed();
      requestAnimationFrame(() => build(false));
      if (!fxRaf) fxRaf = requestAnimationFrame(tickFx);
    }

    function close() {
      isOpen = false;
      clearTimers();
      if (fxRaf) { cancelAnimationFrame(fxRaf); fxRaf = null; }
      finalModal.classList.add('hidden');
      finalModal.setAttribute('aria-hidden', 'true');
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
    lockMonthsCount.textContent = `${visited.size}/12`;
    lockDesc.textContent = `Открыто ${visited.size} из 12 месяцев. Обойди оставшиеся сундуки, или загляни в финал прямо сейчас.`;
    lockBgStatus.innerHTML = mediaStore && mediaStore.bgAudio
      ? `Фон: <code>${mediaStore.bgAudio.name}</code>`
      : 'Фон: 8-битная мелодия (или закинь <code>audio/bg.mp3</code>)';
    finalLockModal.classList.remove('hidden');
    finalLockModal.setAttribute('aria-hidden', 'false');
  }

  function closeFinalLock() {
    finalLockModal.classList.add('hidden');
    finalLockModal.setAttribute('aria-hidden', 'true');
  }

  function openFinalFlow(force = false) {
    if (visited.size >= 12 || force) {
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

  // Слушатели модалок и кнопок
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
    const nextIdx = getNextUnvisited();
    walkToNode(nextIdx);
  });

  resetBtn.addEventListener('click', () => {
    visited.clear();
    viewedDays.clear();
    safeSaveSet(VISITED_KEY, visited);
    safeSaveSet(VIEWED_DAYS_KEY, viewedDays);
    currentNodeIdx = 0;
    pathPos = nodes[0].sampleIdx;
    targetPos = pathPos;
    pendingNodeIdx = null;
    bubbleText = CONFIG.greetingBubble || 'Пойдём вспоминать наш год?';
    bubbleUntil = 0;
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
    if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E' || e.key === 'у' || e.key === 'У') {
      e.preventDefault();
      walkToNode(getNextUnvisited());
    }
  });

  // =====================================
  // ЗАГРУЗКА МЕДИА И ЛОКАЛЬНАЯ ПРОВЕРКА
  // =====================================
  function applyMediaStore(store) {
    mediaStore = store;
    repoStatus.textContent = store.sourceLabel;
    const hasReal = store.totalPhotos > 0 || store.totalVoices > 0 || Boolean(store.bgAudio);
    exportManifestBtn.classList.toggle('hidden', !hasReal || store.source === 'manifest');
    BgMusic.attachSource(store.bgAudio);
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

  // =====================================
  // ПОСТРОЕНИЕ ПИКСЕЛЬНОЙ КАРТЫ И ТРОПЫ
  // =====================================
  function buildSmoothPath(pts) {
    const raw = [];
    const segSteps = 26;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < segSteps; s++) {
        const t = s / segSteps;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * (
          (2 * p1.x) +
          (-p0.x + p2.x) * t +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
        );
        const y = 0.5 * (
          (2 * p1.y) +
          (-p0.y + p2.y) * t +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3
        );
        raw.push({ x, y, nodeAnchor: s === 0 ? i : -1, segmentIdx: i });
      }
    }
    raw.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y, nodeAnchor: pts.length - 1, segmentIdx: pts.length - 1 });
    return raw;
  }

  function resizeMap() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    isMobile = vw < 640;

    // Виртуальный пиксельный буфер строго в пропорциях экрана (квадратные пиксели без растяжения!)
    if (isMobile) {
      bufW = 248;
      bufH = Math.max(360, Math.round(bufW * (vh / vw)));
    } else {
      bufH = 288;
      bufW = Math.max(400, Math.min(620, Math.round(bufH * (vw / vh))));
    }

    bufCanvas.width = bufW;
    bufCanvas.height = bufH;
    bufCtx.imageSmoothingEnabled = false;

    mapCanvas.width = vw;
    mapCanvas.height = vh;
    mapCtx.imageSmoothingEnabled = false;

    horizonY = isMobile ? Math.round(bufH * 0.11) : Math.round(bufH * 0.21);

    const coords = isMobile ? MOBILE_POINTS : DESKTOP_POINTS;
    nodes = coords.map((pt, idx) => ({
      index: idx,
      isFinal: idx === 12,
      x: Math.round(pt[0] * bufW),
      y: Math.round(pt[1] * bufH),
      shortName: idx === 12 ? 'ФИНАЛ' : MONTHS[idx].shortName,
      name: idx === 12 ? 'Финал' : MONTHS[idx].name,
      sampleIdx: 0
    }));

    pathSamples = buildSmoothPath(nodes);
    nodes.forEach((n, idx) => {
      const found = pathSamples.findIndex(s => s.nodeAnchor === idx);
      n.sampleIdx = found >= 0 ? found : 0;
    });

    pathPos = nodes[currentNodeIdx].sampleIdx;
    targetPos = pathPos;

    // Расстановка пиксельного мира и пасхалок по месяцам
    props = [];

    // Уютный домик с дымком рядом с финалом!
    props.push({
      type: 'cabin',
      x: isMobile ? Math.round(bufW * 0.78) : Math.round(bufW * 0.86),
      y: isMobile ? Math.round(bufH * 0.15) : Math.round(bufH * 0.26)
    });

    // Замёрзший прудик возле апреля
    props.push({
      type: 'pond',
      x: Math.max(24, Math.min(bufW - 24, nodes[3].x + (isMobile ? -34 : 0))),
      y: Math.min(bufH - 22, nodes[3].y + (isMobile ? 6 : 26))
    });

    // Своя милая пиксельная пасхалка у каждого месяца!
    const monthLandmarks = [
      { idx: 0, type: 'signpost', dx: -22, dy: -6 },
      { idx: 1, type: 'snowman', dx: 22, dy: -2 },
      { idx: 1, type: 'mailbox', dx: -22, dy: 4 },
      { idx: 2, type: 'bush_berry', dx: -22, dy: -4 },
      { idx: 4, type: 'bench', dx: 24, dy: -6 },
      { idx: 5, type: 'campfire', dx: -24, dy: -2 },
      { idx: 6, type: 'cat', dx: 20, dy: -12 },
      { idx: 7, type: 'garland', dx: 0, dy: -22 },
      { idx: 8, type: 'bush_autumn', dx: 22, dy: -4 },
      { idx: 9, type: 'pumpkin', dx: -20, dy: -2 },
      { idx: 10, type: 'woodpile', dx: -22, dy: 2 },
      { idx: 11, type: 'xmas', dx: -24, dy: -6 }
    ];
    monthLandmarks.forEach(lm => {
      const n = nodes[lm.idx];
      const lx = Math.max(14, Math.min(bufW - 14, n.x + lm.dx));
      const ly = Math.max(horizonY + 12, Math.min(bufH - 12, n.y + lm.dy));
      props.push({ type: lm.type, x: lx, y: ly });
    });

    // Викторианские фонари вдоль дороги
    const lampList = isMobile ? [0, 4, 8, 12] : [1, 5, 9, 12];
    lampList.forEach((ni, i) => {
      const n = nodes[ni];
      const lx = Math.max(12, Math.min(bufW - 12, n.x + (i % 2 === 0 ? -18 : 18)));
      const ly = Math.max(horizonY + 14, Math.min(bufH - 14, n.y - 10));
      props.push({ type: 'lamp', x: lx, y: ly });
    });

    // Заснеженные ёлки и голые деревья (не мешают тропинке, домику и HUD)
    const treeCount = isMobile ? 28 : 44;
    for (let i = 0; i < treeCount; i++) {
      const tx = Math.round((0.03 + ((i * 0.371 + 0.05) % 0.94)) * bufW);
      const ty = Math.round(horizonY + 8 + ((i * 0.618) % 0.92) * (bufH - horizonY - 14));

      // Оставляем место под верхним левым HUD-блоком на ПК
      if (!isMobile && tx < 118 && ty < 90) continue;

      let blocked = false;
      for (const n of nodes) {
        if (Math.hypot(tx - n.x, ty - n.y) < 28) { blocked = true; break; }
      }
      if (!blocked) {
        for (let j = 0; j < pathSamples.length; j += 4) {
          if (Math.hypot(tx - pathSamples[j].x, ty - pathSamples[j].y) < 18) { blocked = true; break; }
        }
      }
      if (!blocked) {
        for (const p of props) {
          if (Math.hypot(tx - p.x, ty - p.y) < (p.type === 'cabin' ? 32 : 20)) { blocked = true; break; }
        }
      }
      if (!blocked) {
        const pick = i % 5 === 0 ? 'bare_tree' : (i % 2 === 0 ? 'pine_tall' : 'pine_small');
        props.push({ type: pick, x: tx, y: ty });
      }
    }

    // Пиксельные снежинки в двух слоях
    flakes.length = 0;
    const flakeCount = isMobile ? 34 : 58;
    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * bufW,
        y: Math.random() * bufH,
        speed: 0.14 + Math.random() * 0.25,
        drift: Math.random() * Math.PI * 2,
        big: i % 5 === 0
      });
    }
  }

  function spawnHearts(x, y, count = 4) {
    for (let i = 0; i < count; i++) {
      hearts.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y - 18 + (Math.random() - 0.5) * 6,
        vy: -0.28 - Math.random() * 0.2,
        life: 1
      });
    }
  }

  function setBubble(text, durationMs = 2600) {
    bubbleText = text;
    bubbleUntil = durationMs > 0 ? performance.now() + durationMs : 0;
  }

  function openNode(idx) {
    if (nodes[idx].isFinal) {
      setBubble('Ну что, открываем?', 2600);
      openFinalFlow(false);
    } else {
      const m = MONTHS[idx];
      const hasVoice = Boolean(mediaStore && mediaStore.months[m.id].voice);
      setBubble(hasVoice ? `${m.name}! Тут голосовое!` : `${m.name}! Помнишь?`, 2500);
      renderMonthCalendar(idx);
    }
  }

  function walkToNode(idx) {
    if (isMobile && !hudCollapsed) {
      hudCollapsed = true;
      applyHudCollapse();
    }
    pendingNodeIdx = idx;
    targetPos = nodes[idx].sampleIdx;
    if (Math.abs(targetPos - pathPos) < 1) {
      currentNodeIdx = idx;
      pendingNodeIdx = null;
      spawnHearts(nodes[idx].x, nodes[idx].y, 3);
      openNode(idx);
    } else {
      bubbleText = '';
    }
  }

  function canvasToBuf(evt) {
    const rect = mapCanvas.getBoundingClientRect();
    const cx = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const cy = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return {
      x: ((cx - rect.left) / rect.width) * bufW,
      y: ((cy - rect.top) / rect.height) * bufH
    };
  }

  function findHit(x, y) {
    const rad = isMobile ? 20 : 18;
    for (let i = 0; i < nodes.length; i++) {
      if (Math.hypot(x - nodes[i].x, y - (nodes[i].y - 3)) <= rad) return i;
    }
    return -1;
  }

  mapCanvas.addEventListener('mousemove', (e) => {
    const pt = canvasToBuf(e);
    hoveredIdx = findHit(pt.x, pt.y);
    mapCanvas.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'default';
  });

  mapCanvas.addEventListener('click', (e) => {
    const pt = canvasToBuf(e);
    const hit = findHit(pt.x, pt.y);
    if (hit >= 0) walkToNode(hit);
  });

  let lastFootTs = 0;

  function renderGame(time) {
    // 1. Шаг персонажей вдоль тропы
    let isWalking = false;
    const diff = targetPos - pathPos;
    if (Math.abs(diff) > 0.5) {
      isWalking = true;
      const prev = pathSamples[Math.floor(pathPos)];
      const stepSpd = Math.min(1.6, Math.max(0.75, Math.abs(diff) * 0.05));
      pathPos += Math.sign(diff) * stepSpd;
      const cur = pathSamples[Math.max(0, Math.min(pathSamples.length - 1, Math.floor(pathPos)))];
      if (cur.x - prev.x > 0.08) facingDir = 1;
      else if (cur.x - prev.x < -0.08) facingDir = -1;

      if (time - walkTimer > 150) {
        walkTimer = time;
        walkFrame = 1 - walkFrame;
      }

      if (time - lastFootTs > 180) {
        lastFootTs = time;
        footprints.push({ x: Math.round(cur.x - 5), y: Math.round(cur.y + 1), life: 1 });
        footprints.push({ x: Math.round(cur.x + 6), y: Math.round(cur.y + 2), life: 1 });
        if (footprints.length > 36) footprints.splice(0, 2);
      }
    } else if (pendingNodeIdx !== null) {
      pathPos = targetPos;
      currentNodeIdx = pendingNodeIdx;
      const arrived = pendingNodeIdx;
      pendingNodeIdx = null;
      spawnHearts(nodes[arrived].x, nodes[arrived].y, 4);
      openNode(arrived);
    }

    const sIdx = Math.max(0, Math.min(pathSamples.length - 1, Math.round(pathPos)));
    const anchor = pathSamples[sIdx] || { x: bufW / 2, y: bufH / 2 };

    // 2. Рисуем фон + пруд + каменную тропу на низкоразрешённый пиксельный буфер
    PixelArt.drawBackdrop(bufCtx, bufW, bufH, horizonY, time);

    const pond = props.find(p => p.type === 'pond');
    if (pond) PixelArt.drawIcePond(bufCtx, pond.x, pond.y);

    PixelArt.drawStoneTrail(bufCtx, pathSamples, visited.size);

    // 3. Следы на снегу
    for (let i = footprints.length - 1; i >= 0; i--) {
      const fp = footprints[i];
      fp.life -= 0.0025;
      if (fp.life <= 0) { footprints.splice(i, 1); continue; }
      bufCtx.fillStyle = fp.life > 0.5 ? '#8b95ab' : '#adb4c4';
      bufCtx.fillRect(fp.x, fp.y, 2, 1);
    }

    // 4. Дым из трубы домика
    const cabin = props.find(p => p.type === 'cabin');
    if (cabin && time - lastSmokeTs > 420) {
      lastSmokeTs = time;
      smokePuffs.push({ x: cabin.x + 7, y: cabin.y - 25, life: 1 });
    }

    // 5. Отрисовка объектов по Y для честной пиксельной глубины
    const nextIdx = getNextUnvisited();
    const queue = [];
    const animAlt = Math.floor(time / 480) % 2 === 0;

    props.forEach(p => {
      if (p.type === 'pond') return;
      queue.push({
        y: p.y,
        draw: () => {
          if (p.type === 'cabin') {
            PixelArt.drawDitherGlow(bufCtx, p.x - 4, p.y - 4, 15, 7, 'rgba(255,212,110,0.22)', 'rgba(255,220,125,0.2)');
            PixelArt.drawStamp(bufCtx, animAlt ? 'cabin_1' : 'cabin_2', p.x, p.y);
          } else if (p.type === 'lamp') {
            PixelArt.drawDitherGlow(bufCtx, p.x, p.y - 16, 13, 6, 'rgba(255,220,125,0.24)', 'rgba(255,240,165,0.3)');
            PixelArt.drawDitherGlow(bufCtx, p.x, p.y + 1, 14, 7, 'rgba(255,215,120,0.24)', 'rgba(255,228,150,0.22)');
            PixelArt.drawStamp(bufCtx, 'lamp', p.x, p.y);
          } else if (p.type === 'campfire') {
            PixelArt.drawDitherGlow(bufCtx, p.x, p.y - 4, 12, 6, 'rgba(255,145,55,0.28)', 'rgba(255,210,110,0.26)');
            PixelArt.drawStamp(bufCtx, animAlt ? 'campfire_1' : 'campfire_2', p.x, p.y);
          } else if (p.type === 'pumpkin') {
            PixelArt.drawDitherGlow(bufCtx, p.x, p.y - 4, 8, 4, 'rgba(255,175,65,0.25)', 'rgba(255,215,115,0.25)');
            PixelArt.drawStamp(bufCtx, 'pumpkin', p.x, p.y);
          } else if (p.type === 'xmas') {
            PixelArt.drawDitherGlow(bufCtx, p.x, p.y - 10, 14, 7, 'rgba(255,220,120,0.2)', 'rgba(255,240,160,0.2)');
            PixelArt.drawStamp(bufCtx, animAlt ? 'xmas_1' : 'xmas_2', p.x, p.y);
          } else if (p.type === 'cat') {
            PixelArt.drawStamp(bufCtx, animAlt ? 'cat_1' : 'cat_2', p.x, p.y);
          } else if (p.type === 'garland') {
            PixelArt.drawStamp(bufCtx, animAlt ? 'garland_1' : 'garland_2', p.x, p.y);
          } else {
            PixelArt.drawStamp(bufCtx, p.type, p.x, p.y);
          }
        }
      });
    });

    nodes.forEach((node, idx) => {
      queue.push({
        y: node.y,
        draw: () => {
          if (node.isFinal) {
            PixelArt.drawFinalGift(bufCtx, node, visited.size >= 12, hoveredIdx === idx, time);
          } else {
            const b = mediaStore ? mediaStore.months[idx + 1] : null;
            PixelArt.drawCheckpoint(bufCtx, node, {
              visited: visited.has(idx),
              hovered: hoveredIdx === idx,
              isNext: idx === nextIdx,
              photoCount: b && !b.isDemo ? b.items.length : 0,
              hasVoice: Boolean(b && b.voice && b.voice.url),
              isReal: Boolean(b && !b.isDemo && b.items.length > 0)
            }, time);
          }
        }
      });
    });

    // Женя и Ульяна рядышком (16px спрайты, стоят тесно парой!)
    const zx = anchor.x - 8;
    const zy = anchor.y + 1;
    const ux = anchor.x + 8;
    const uy = anchor.y + 2;

    queue.push({
      y: zy,
      draw: () => PixelArt.drawCharacter(bufCtx, 'zhenya', zx, zy, facingDir, walkFrame, isWalking, time, -13, 0)
    });
    queue.push({
      y: uy,
      draw: () => PixelArt.drawCharacter(bufCtx, 'ulyana', ux, uy, facingDir, 1 - walkFrame, isWalking, time, 18, 0)
    });

    queue.sort((a, b) => a.y - b.y);
    queue.forEach(q => q.draw());

    // Дым из трубы поверх сцены
    for (let i = smokePuffs.length - 1; i >= 0; i--) {
      const s = smokePuffs[i];
      s.y -= 0.14;
      s.x += Math.sin(time * 0.002 + i) * 0.08;
      s.life -= 0.01;
      if (s.life <= 0) { smokePuffs.splice(i, 1); continue; }
      bufCtx.fillStyle = s.life > 0.5 ? '#eef2fa' : 'rgba(230,235,245,0.45)';
      bufCtx.fillRect(Math.round(s.x), Math.round(s.y), s.life > 0.4 ? 3 : 2, 2);
    }

    // Пиксельные сердечки над героями при прибытии
    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.y += h.vy;
      h.life -= 0.018;
      if (h.life <= 0) { hearts.splice(i, 1); continue; }
      const hx = Math.round(h.x), hy = Math.round(h.y);
      bufCtx.fillStyle = '#ff5470';
      bufCtx.fillRect(hx - 1, hy, 1, 1);
      bufCtx.fillRect(hx + 1, hy, 1, 1);
      bufCtx.fillRect(hx - 2, hy + 1, 5, 1);
      bufCtx.fillRect(hx - 1, hy + 2, 3, 1);
      bufCtx.fillRect(hx, hy + 3, 1, 1);
    }

    // Снег
    for (const f of flakes) {
      f.y += f.speed;
      f.x += Math.sin(time * 0.001 + f.drift) * 0.1;
      if (f.y > bufH + 2) { f.y = -2; f.x = Math.random() * bufW; }
      bufCtx.fillStyle = f.big ? '#ffffff' : 'rgba(255,255,255,0.72)';
      bufCtx.fillRect(Math.round(f.x), Math.round(f.y), f.big ? 2 : 1, f.big ? 2 : 1);
    }

    // Речевое облачко над парой
    if (bubbleText && !isWalking && (bubbleUntil === 0 || time < bubbleUntil)) {
      PixelArt.drawSpeechBubble(bufCtx, bubbleText, anchor.x, anchor.y - 37, isMobile ? 182 : 216);
    }

    // Nearest-neighbor перенос пиксельного буфера на полный экран!
    mapCtx.imageSmoothingEnabled = false;
    mapCtx.clearRect(0, 0, mapCanvas.width, mapCanvas.height);
    mapCtx.drawImage(bufCanvas, 0, 0, bufW, bufH, 0, 0, mapCanvas.width, mapCanvas.height);

    requestAnimationFrame(renderGame);
  }

  resizeMap();
  renderHudGrid();
  window.addEventListener('resize', () => {
    resizeMap();
    HeartFinale.handleResize();
  });

  requestAnimationFrame(renderGame);
})();
