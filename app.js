(() => {
  const CONFIG = window.SITE_CONFIG || {
    year: 2026,
    names: 'Ульяна и Женя',
    showDemoWhenEmpty: true,
    bgMusicVolume: 0.42,
    bgMusicDuckVolume: 0.08,
    autoStartMusicOnFinale: true,
    heartMaxCardsDesktop: 36,
    heartMaxCardsMobile: 26,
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
    { id: 1, shortName: 'Янв', name: 'Январь', gen: 'января', folder: '01' },
    { id: 2, shortName: 'Фев', name: 'Февраль', gen: 'февраля', folder: '02' },
    { id: 3, shortName: 'Мар', name: 'Март', gen: 'марта', folder: '03' },
    { id: 4, shortName: 'Апр', name: 'Апрель', gen: 'апреля', folder: '04' },
    { id: 5, shortName: 'Май', name: 'Май', gen: 'мая', folder: '05' },
    { id: 6, shortName: 'Июн', name: 'Июнь', gen: 'июня', folder: '06' },
    { id: 7, shortName: 'Июл', name: 'Июль', gen: 'июля', folder: '07' },
    { id: 8, shortName: 'Авг', name: 'Август', gen: 'августа', folder: '08' },
    { id: 9, shortName: 'Сен', name: 'Сентябрь', gen: 'сентября', folder: '09' },
    { id: 10, shortName: 'Окт', name: 'Октябрь', gen: 'октября', folder: '10' },
    { id: 11, shortName: 'Ноя', name: 'Ноябрь', gen: 'ноября', folder: '11' },
    { id: 12, shortName: 'Дек', name: 'Декабрь', gen: 'декабря', folder: '12' }
  ];

  const WEEKDAYS_FULL = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];

  const DESKTOP_POINTS = [
    [0.09, 0.84], [0.24, 0.87], [0.40, 0.81], [0.58, 0.86],
    [0.76, 0.81], [0.89, 0.69], [0.76, 0.58], [0.56, 0.60],
    [0.36, 0.57], [0.16, 0.54], [0.22, 0.39], [0.46, 0.36],
    [0.74, 0.33]
  ];

  const MOBILE_POINTS = [
    [0.24, 0.92], [0.70, 0.86], [0.30, 0.79], [0.72, 0.73],
    [0.28, 0.66], [0.72, 0.60], [0.28, 0.53], [0.72, 0.47],
    [0.28, 0.40], [0.72, 0.34], [0.30, 0.27], [0.68, 0.22],
    [0.48, 0.14]
  ];

  const STORAGE_KEY = 'uj_2026_visited_v1';

  // DOM элементы
  const canvas = document.getElementById('map-canvas');
  const ctx = canvas.getContext('2d');
  const snowCanvas = document.getElementById('snow-bg');
  const snowCtx = snowCanvas.getContext('2d');

  const progressEl = document.getElementById('progress-count');
  const musicBtn = document.getElementById('music-btn');
  const musicBtnLabel = document.getElementById('music-btn-label');
  const finalBtn = document.getElementById('final-btn');
  const resetBtn = document.getElementById('reset-btn');
  const walkHint = document.getElementById('walk-hint');
  const locationLabel = document.getElementById('location-label');
  const repoStatus = document.getElementById('repo-status');
  const localFolderInput = document.getElementById('local-folder');
  const exportManifestBtn = document.getElementById('export-manifest-btn');
  const toastEl = document.getElementById('toast');

  const monthModal = document.getElementById('month-modal');
  const closeMonthBtn = document.getElementById('close-month');
  const prevMonthBtn = document.getElementById('prev-month-btn');
  const nextMonthBtn = document.getElementById('next-month-btn');
  const monthEyebrow = document.getElementById('month-eyebrow');
  const monthTitle = document.getElementById('month-title');
  const monthMetaPill = document.getElementById('month-meta-pill');
  const calendarGrid = document.getElementById('calendar-grid');
  const monthEmptyBar = document.getElementById('month-empty-bar');
  const monthFolderHint = document.getElementById('month-folder-hint');
  const monthDemoBar = document.getElementById('month-demo-bar');
  const monthDemoFolder = document.getElementById('month-demo-folder');

  const voiceBox = document.getElementById('voice-box');
  const voicePlayBtn = document.getElementById('voice-play');
  const voiceTitle = document.getElementById('voice-title');
  const voiceTime = document.getElementById('voice-time');
  const voiceWave = document.getElementById('voice-wave');
  const voiceAudio = document.getElementById('voice-audio');
  const voiceEmptyHint = document.getElementById('voice-empty-hint');
  const voiceFolderHint = document.getElementById('voice-folder-hint');

  const polaroidModal = document.getElementById('polaroid-modal');
  const polaroidCard = document.getElementById('polaroid-card');
  const closePolaroidBtn = document.getElementById('close-polaroid');
  const polFrame = document.getElementById('pol-frame');
  const polImg = document.getElementById('pol-img');
  const polVideo = document.getElementById('pol-video');
  const polFilmStamp = document.getElementById('pol-film-stamp');
  const polPrev = document.getElementById('pol-prev');
  const polNext = document.getElementById('pol-next');
  const polCounter = document.getElementById('pol-counter');
  const polDots = document.getElementById('pol-dots');
  const polDemoTag = document.getElementById('pol-demo-tag');
  const polSignature = document.getElementById('pol-signature');
  const polDateBadge = document.getElementById('pol-date-badge');
  const polWeekday = document.getElementById('pol-weekday');
  const polCaption = document.getElementById('pol-caption');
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

  const letterModal = document.getElementById('letter-modal');
  const closeLetterBtn = document.getElementById('close-letter');
  const letterTitleEl = document.getElementById('letter-title');
  const letterBodyEl = document.getElementById('letter-body');
  const letterSignEl = document.getElementById('letter-sign');
  const letterOkBtn = document.getElementById('letter-ok');

  const bgAudio = document.getElementById('bg-audio');

  // Применяем тексты из config.js
  finalTitleEl.textContent = CONFIG.finalTitle || 'Спасибо за этот год';
  finalSubtitleEl.textContent = CONFIG.finalSubtitle || `${CONFIG.names || 'Ульяна и Женя'} • ${YEAR}`;
  heartCenterMain.textContent = CONFIG.finalCenterText || '12 месяцев рядом';
  letterTitleEl.textContent = CONFIG.finalLetterTitle || 'Для Ульяны';
  letterBodyEl.textContent = CONFIG.finalLetterBody || 'Спасибо за этот год рядом!';
  letterSignEl.textContent = CONFIG.finalLetterSign || `С теплом • ${YEAR}`;

  // Безопасная работа с localStorage
  function loadVisited() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr.filter(n => Number.isInteger(n) && n >= 0 && n < 12) : []);
    } catch (_) {
      return new Set();
    }
  }

  let visited = loadVisited();
  let mediaStore = null;
  let openMonthIdx = -1;
  let activeDayItems = [];
  let activeSlideIdx = 0;

  let width = 960;
  let height = 620;
  let isMobile = false;
  let nodes = [];
  let pathSamples = [];
  let decorItems = [];
  let currentNodeIdx = 0;
  let pathPos = 0;
  let targetPos = 0;
  let pendingNodeIdx = null;
  let facingDir = 1;
  let walkPhase = 0;
  let hoveredIdx = -1;
  const footprints = [];
  const hearts = [];
  const fgFlakes = [];
  const bgFlakes = [];

  // Голосовой плеер
  const WAVE_BARS = 38;
  let isDemoVoiceMode = false;
  let demoPlaying = false;
  let demoElapsed = 0;
  const DEMO_DURATION = 14;
  let demoTimer = null;
  let sharedAudioCtx = null;
  let chimeStep = 0;
  let chimeInterval = null;

  // Уведомление
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add('hidden');
    }, 2600);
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
  // ФОНОВАЯ МУЗЫКА С АВТОПРИГЛУШЕНИЕМ
  // =====================================
  const BgMusic = (() => {
    let wantPlaying = false;
    let userExplicitlyMuted = false;
    let hasRealTrack = false;
    let isDucked = false;
    let fadeRaf = null;

    // Параметры встроенного мягкого зимнего эмбиента (если audio/bg.mp3 ещё не залит)
    let synthMaster = null;
    let synthTimer = null;
    let chordIdx = 0;
    let melodyStep = 0;
    const CHORDS = [
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [146.83, 220.00, 261.63, 349.23], // Dm7
      [116.54, 174.61, 233.08, 293.66], // Bbmaj7
      [130.81, 196.00, 246.94, 329.63]  // Cmaj7
    ];
    const BELLS = [
      523.25, 659.25, 698.46, 523.25,
      587.33, 659.25, 523.25, 440.00,
      466.16, 587.33, 659.25, 523.25,
      392.00, 493.88, 523.25, 659.25
    ];

    function updateUi() {
      musicBtn.classList.toggle('is-playing', wantPlaying);
      musicBtn.classList.toggle('is-ducked', wantPlaying && isDucked);
      musicBtn.setAttribute('aria-pressed', String(wantPlaying));
      musicBtnLabel.textContent = wantPlaying ? (isDucked ? 'Тише' : 'Музыка') : 'Музыка';

      finalMusicBtn.classList.toggle('is-playing', wantPlaying);
      finalMusicBtn.setAttribute('aria-pressed', String(wantPlaying));
      finalMusicBtn.textContent = wantPlaying ? (isDucked ? '♫ Тише' : '♫ Пауза') : '♫ Музыка';
    }

    function stopFade() {
      if (fadeRaf) {
        cancelAnimationFrame(fadeRaf);
        fadeRaf = null;
      }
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
      const step = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        bgAudio.volume = startVol + (clamped - startVol) * t;
        if (t < 1) fadeRaf = requestAnimationFrame(step);
        else fadeRaf = null;
      };
      fadeRaf = requestAnimationFrame(step);
    }

    function ensureSynthMaster() {
      const ac = getAudioCtx();
      if (!ac) return null;
      if (!synthMaster) {
        synthMaster = ac.createGain();
        synthMaster.gain.value = 0.0001;
        synthMaster.connect(ac.destination);
      }
      return { ac, master: synthMaster };
    }

    function fadeSynth(targetGain, durationSec = 0.4) {
      if (!synthMaster || !sharedAudioCtx) return;
      const now = sharedAudioCtx.currentTime;
      const safeTarget = Math.max(0.0001, targetGain);
      synthMaster.gain.cancelScheduledValues(now);
      synthMaster.gain.setValueAtTime(Math.max(0.0001, synthMaster.gain.value), now);
      synthMaster.gain.exponentialRampToValueAtTime(safeTarget, now + durationSec);
    }

    function playAmbientNote() {
      if (!wantPlaying || hasRealTrack) return;
      const ctxInfo = ensureSynthMaster();
      if (!ctxInfo) return;
      const { ac, master } = ctxInfo;
      const now = ac.currentTime;

      // Раз в 4 удара мягко меняем тёплый аккорд
      if (melodyStep % 4 === 0) {
        const chord = CHORDS[chordIdx % CHORDS.length];
        chordIdx++;
        chord.forEach((freq) => {
          const osc = ac.createOscillator();
          const gain = ac.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.04, now + 0.8);
          gain.gain.exponentialRampToValueAtTime(0.0008, now + 3.8);
          osc.connect(gain);
          gain.connect(master);
          osc.start(now);
          osc.stop(now + 4.0);
        });
      }

      // Нежная верхняя нотка (колокольчик / шкатулка)
      const bellFreq = BELLS[melodyStep % BELLS.length];
      melodyStep++;
      const bell = ac.createOscillator();
      const bellGain = ac.createGain();
      bell.type = 'triangle';
      bell.frequency.value = bellFreq;
      bellGain.gain.setValueAtTime(0.0001, now);
      bellGain.gain.exponentialRampToValueAtTime(0.032, now + 0.04);
      bellGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.25);
      bell.connect(bellGain);
      bellGain.connect(master);
      bell.start(now);
      bell.stop(now + 1.3);
    }

    function stopAmbientLoop() {
      if (synthTimer) {
        clearInterval(synthTimer);
        synthTimer = null;
      }
      if (synthMaster && sharedAudioCtx) {
        fadeSynth(0.0001, 0.25);
      }
    }

    function startAmbientLoop() {
      stopAmbientLoop();
      const ctxInfo = ensureSynthMaster();
      if (!ctxInfo) return;
      const target = isDucked ? (demoPlaying ? 0.0001 : 0.09) : 0.65;
      fadeSynth(target, 0.6);
      playAmbientNote();
      synthTimer = setInterval(playAmbientNote, 960);
    }

    function startPlayback(showNotification = false) {
      wantPlaying = true;
      userExplicitlyMuted = false;

      if (hasRealTrack && bgAudio.src) {
        stopAmbientLoop();
        const target = isDucked ? BG_DUCK_VOL : BG_VOL;
        bgAudio.volume = 0.01;
        bgAudio.play().then(() => {
          fadeHtmlAudio(target, 650);
          updateUi();
          if (showNotification) showToast('Фоновая музыка включена');
        }).catch(() => {
          wantPlaying = false;
          updateUi();
          if (showNotification) showToast('Тапни ещё раз, чтобы включить музыку');
        });
      } else {
        bgAudio.pause();
        startAmbientLoop();
        updateUi();
        if (showNotification) showToast('Играет зимняя мелодия (залей audio/bg.mp3 для своей)');
      }
    }

    function stopPlayback(byUser = true) {
      wantPlaying = false;
      if (byUser) userExplicitlyMuted = true;
      stopFade();
      stopAmbientLoop();
      bgAudio.pause();
      updateUi();
    }

    function toggle() {
      if (wantPlaying) stopPlayback(true);
      else startPlayback(true);
    }

    function attachSource(bgMeta) {
      const wasPlaying = wantPlaying;
      const newUrl = bgMeta && bgMeta.url ? bgMeta.url : '';
      if (newUrl && bgAudio.getAttribute('data-url') === newUrl) return;

      bgAudio.pause();
      bgAudio.removeAttribute('src');
      bgAudio.removeAttribute('data-url');
      stopAmbientLoop();

      if (newUrl) {
        hasRealTrack = true;
        bgAudio.src = newUrl;
        bgAudio.setAttribute('data-url', newUrl);
        bgAudio.load();
        if (wasPlaying) startPlayback(false);
      } else {
        hasRealTrack = false;
        if (wasPlaying) startAmbientLoop();
      }
      updateUi();
    }

    function setDucked(duck) {
      isDucked = Boolean(duck);
      if (!wantPlaying) {
        updateUi();
        return;
      }
      if (hasRealTrack) {
        fadeHtmlAudio(isDucked ? BG_DUCK_VOL : BG_VOL, isDucked ? 260 : 520);
      } else {
        const target = isDucked ? (demoPlaying ? 0.0001 : 0.09) : 0.65;
        fadeSynth(target, isDucked ? 0.25 : 0.55);
      }
      updateUi();
    }

    function autoStartIfAllowed() {
      if (!CONFIG.autoStartMusicOnFinale) return;
      if (wantPlaying || userExplicitlyMuted) return;
      startPlayback(false);
    }

    updateUi();
    return { toggle, attachSource, setDucked, autoStartIfAllowed, isPlaying: () => wantPlaying };
  })();

  function syncMusicDucking() {
    const voiceActive = !voiceAudio.paused && !voiceAudio.ended;
    const videoActive = !polVideo.paused && !polVideo.ended && !polVideo.classList.contains('hidden');
    BgMusic.setDucked(voiceActive || demoPlaying || videoActive);
  }

  musicBtn.addEventListener('click', () => BgMusic.toggle());
  finalMusicBtn.addEventListener('click', () => BgMusic.toggle());

  // =====================================
  // ПРОГРЕСС И УВЕДОМЛЕНИЕ О 12/12
  // =====================================
  function saveVisited() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...visited]));
    } catch (_) {}
    progressEl.textContent = visited.size;
    finalBtn.classList.toggle('hidden', visited.size < 12);
  }

  function markMonthVisited(idx) {
    const prevSize = visited.size;
    visited.add(idx);
    saveVisited();
    if (prevSize < 12 && visited.size === 12) {
      showToast('Все 12 месяцев открыты! Финал разблокирован 🎁');
      spawnHeartBurst(nodes[12].x, nodes[12].y, 12);
    }
  }

  function formatSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, '0')}`;
  }

  function pluralMoments(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} момент`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} момента`;
    return `${n} моментов`;
  }

  // =====================================
  // ГОЛОСОВОЙ ПЛЕЕР
  // =====================================
  function renderWaveform(seed) {
    voiceWave.innerHTML = '';
    for (let i = 0; i < WAVE_BARS; i++) {
      const bar = document.createElement('div');
      bar.className = 'bar';
      const wave = Math.abs(Math.sin(i * 0.42 + seed * 1.7) * 0.65 + Math.cos(i * 0.91 + seed) * 0.35);
      const pct = Math.max(22, Math.min(100, Math.round(24 + wave * 76)));
      bar.style.height = pct + '%';
      voiceWave.appendChild(bar);
    }
  }

  function updateWaveProgress(ratio) {
    const clamped = Math.max(0, Math.min(1, ratio || 0));
    const bars = voiceWave.querySelectorAll('.bar');
    const filled = Math.round(clamped * bars.length);
    bars.forEach((b, i) => {
      b.classList.toggle('active', i < filled);
    });
  }

  function stopDemoChime() {
    if (chimeInterval) {
      clearInterval(chimeInterval);
      chimeInterval = null;
    }
  }

  function startDemoChime() {
    stopDemoChime();
    const ac = getAudioCtx();
    if (!ac) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25, 587.33];
    const playTone = () => {
      if (!sharedAudioCtx) return;
      const now = sharedAudioCtx.currentTime;
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[chimeStep % notes.length];
      chimeStep++;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.68);
    };
    playTone();
    chimeInterval = setInterval(playTone, 650);
  }

  function stopVoicePlayback() {
    voiceAudio.pause();
    demoPlaying = false;
    stopDemoChime();
    if (demoTimer) {
      clearInterval(demoTimer);
      demoTimer = null;
    }
    voicePlayBtn.textContent = '▶';
    voicePlayBtn.classList.remove('playing');
    voiceTitle.classList.remove('is-playing');
    syncMusicDucking();
  }

  function setupVoiceForMonth(month1, bucket) {
    stopVoicePlayback();
    demoElapsed = 0;
    voiceAudio.removeAttribute('src');
    renderWaveform(month1);
    updateWaveProgress(0);
    voiceFolderHint.textContent = `audio/${bucket.folder}.mp3`;

    if (bucket.voice && bucket.voice.url) {
      isDemoVoiceMode = false;
      voiceBox.classList.remove('hidden');
      voiceEmptyHint.classList.add('hidden');
      voiceTitle.textContent = `Голосовое • ${MONTHS[month1 - 1].name}`;
      voiceTime.textContent = '0:00 / --:--';
      voiceAudio.src = bucket.voice.url;
      voiceAudio.load();
    } else if (bucket.isDemo) {
      isDemoVoiceMode = true;
      voiceBox.classList.remove('hidden');
      voiceEmptyHint.classList.remove('hidden');
      voiceTitle.textContent = 'Превью плеера (демо-шкатулка)';
      voiceTime.textContent = `0:00 / ${formatSec(DEMO_DURATION)}`;
    } else {
      isDemoVoiceMode = false;
      voiceBox.classList.add('hidden');
      voiceEmptyHint.classList.remove('hidden');
    }
  }

  voicePlayBtn.addEventListener('click', () => {
    if (isDemoVoiceMode) {
      if (demoPlaying) {
        stopVoicePlayback();
      } else {
        demoPlaying = true;
        voicePlayBtn.textContent = '❚❚';
        voicePlayBtn.classList.add('playing');
        voiceTitle.classList.add('is-playing');
        syncMusicDucking();
        startDemoChime();
        let lastTs = performance.now();
        demoTimer = setInterval(() => {
          const now = performance.now();
          demoElapsed += (now - lastTs) / 1000;
          lastTs = now;
          if (demoElapsed >= DEMO_DURATION) {
            demoElapsed = 0;
            updateWaveProgress(0);
            voiceTime.textContent = `0:00 / ${formatSec(DEMO_DURATION)}`;
            stopVoicePlayback();
            return;
          }
          updateWaveProgress(demoElapsed / DEMO_DURATION);
          voiceTime.textContent = `${formatSec(demoElapsed)} / ${formatSec(DEMO_DURATION)}`;
        }, 120);
      }
      return;
    }

    if (!voiceAudio.getAttribute('src')) return;
    if (voiceAudio.paused) {
      voiceAudio.play().catch(() => {});
    } else {
      voiceAudio.pause();
    }
  });

  voiceAudio.addEventListener('loadedmetadata', () => {
    voiceTime.textContent = `0:00 / ${formatSec(voiceAudio.duration)}`;
  });
  voiceAudio.addEventListener('play', () => {
    voicePlayBtn.textContent = '❚❚';
    voicePlayBtn.classList.add('playing');
    voiceTitle.classList.add('is-playing');
    syncMusicDucking();
  });
  voiceAudio.addEventListener('pause', () => {
    voicePlayBtn.textContent = '▶';
    voicePlayBtn.classList.remove('playing');
    voiceTitle.classList.remove('is-playing');
    syncMusicDucking();
  });
  voiceAudio.addEventListener('timeupdate', () => {
    if (!voiceAudio.duration) return;
    updateWaveProgress(voiceAudio.currentTime / voiceAudio.duration);
    voiceTime.textContent = `${formatSec(voiceAudio.currentTime)} / ${formatSec(voiceAudio.duration)}`;
  });
  voiceAudio.addEventListener('ended', () => {
    updateWaveProgress(0);
    voiceAudio.currentTime = 0;
    voicePlayBtn.textContent = '▶';
    voicePlayBtn.classList.remove('playing');
    voiceTitle.classList.remove('is-playing');
    syncMusicDucking();
  });

  let isScrubbingWave = false;
  function seekWaveAt(clientX) {
    const rect = voiceWave.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    updateWaveProgress(ratio);
    if (isDemoVoiceMode) {
      demoElapsed = ratio * DEMO_DURATION;
      voiceTime.textContent = `${formatSec(demoElapsed)} / ${formatSec(DEMO_DURATION)}`;
    } else if (voiceAudio.duration) {
      voiceAudio.currentTime = ratio * voiceAudio.duration;
      voiceTime.textContent = `${formatSec(voiceAudio.currentTime)} / ${formatSec(voiceAudio.duration)}`;
    }
  }
  voiceWave.addEventListener('pointerdown', (e) => {
    isScrubbingWave = true;
    voiceWave.setPointerCapture(e.pointerId);
    seekWaveAt(e.clientX);
  });
  voiceWave.addEventListener('pointermove', (e) => {
    if (isScrubbingWave) seekWaveAt(e.clientX);
  });
  voiceWave.addEventListener('pointerup', () => { isScrubbingWave = false; });
  voiceWave.addEventListener('pointercancel', () => { isScrubbingWave = false; });

  // =====================================
  // КАЛЕНДАРЬ МЕСЯЦА 2026
  // =====================================
  function renderMonthCalendar(idx) {
    openMonthIdx = idx;
    const info = MONTHS[idx];
    const mNum = info.id;
    const bucket = mediaStore ? mediaStore.months[mNum] : { folder: info.folder, days: {}, items: [], voice: null, isDemo: false };

    markMonthVisited(idx);
    locationLabel.textContent = `Сейчас: ${info.name}`;

    prevMonthBtn.disabled = idx <= 0;
    nextMonthBtn.disabled = idx >= 11;

    monthEyebrow.textContent = `Месяц ${info.folder} • ${YEAR}`;
    monthTitle.textContent = `${info.name} ${YEAR}`;
    monthMetaPill.textContent = bucket.isDemo
      ? `${pluralMoments(bucket.items.length)} (демо)`
      : pluralMoments(bucket.items.length);

    setupVoiceForMonth(mNum, bucket);

    calendarGrid.innerHTML = '';
    const firstDayJs = new Date(YEAR, idx, 1).getDay();
    const leadEmpty = (firstDayJs + 6) % 7;
    const totalDays = MediaLoader.daysInMonth(YEAR, mNum);

    for (let e = 0; e < leadEmpty; e++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'cal-day empty';
      calendarGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= totalDays; day++) {
      const cell = document.createElement('div');
      const col = (leadEmpty + day - 1) % 7;
      const isWeekend = col >= 5;
      const dayItems = bucket.days[day] || [];

      if (dayItems.length > 0) {
        const tilt = (((day * 17 + mNum * 7) % 9) - 4) * 0.85;
        cell.className = 'cal-day has-media' + (dayItems.length > 1 ? ' is-stack' : '');
        cell.style.setProperty('--tilt', `${tilt.toFixed(1)}deg`);

        const cover = dayItems[0];
        const wrap = document.createElement('div');
        wrap.className = 'day-thumb-wrap';

        if (cover.type === 'video') {
          const vid = document.createElement('video');
          vid.className = 'day-thumb';
          vid.src = cover.url + '#t=0.1';
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          wrap.appendChild(vid);

          const vIcon = document.createElement('div');
          vIcon.className = 'day-video-icon';
          vIcon.textContent = '▶';
          wrap.appendChild(vIcon);
        } else {
          const img = document.createElement('img');
          img.className = 'day-thumb';
          img.src = cover.url;
          img.alt = `${day} ${info.gen}`;
          img.loading = 'lazy';
          wrap.appendChild(img);
        }

        const pin = document.createElement('span');
        pin.className = 'day-num-pin';
        pin.textContent = day;

        cell.appendChild(wrap);
        cell.appendChild(pin);

        if (dayItems.length > 1) {
          const mb = document.createElement('span');
          mb.className = 'day-multi-badge';
          mb.textContent = `1/${dayItems.length}`;
          cell.appendChild(mb);
        }

        cell.addEventListener('click', () => openPolaroid(dayItems, 0));
      } else {
        cell.className = 'cal-day' + (isWeekend ? ' weekend' : '');
        cell.textContent = day;
      }

      calendarGrid.appendChild(cell);
    }

    monthFolderHint.textContent = `photos/${info.folder}/`;
    monthDemoFolder.textContent = `photos/${info.folder}/`;
    monthEmptyBar.classList.toggle('hidden', bucket.items.length > 0 || bucket.isDemo);
    monthDemoBar.classList.toggle('hidden', !bucket.isDemo);

    monthModal.classList.remove('hidden');
    monthModal.setAttribute('aria-hidden', 'false');
  }

  function closeMonthModal() {
    stopVoicePlayback();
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
  // БУМАЖНЫЙ ПОЛАРОИД
  // =====================================
  function renderPolaroidSlide() {
    const item = activeDayItems[activeSlideIdx];
    if (!item) return;
    const mInfo = MONTHS[item.month - 1];
    const dateObj = new Date(YEAR, item.month - 1, item.day);
    const weekday = WEEKDAYS_FULL[dateObj.getDay()];

    const dd = String(item.day).padStart(2, '0');
    const mm = String(item.month).padStart(2, '0');
    const yy = String(YEAR).slice(-2);

    polFilmStamp.textContent = `${dd}.${mm}.${yy}`;
    polDateBadge.textContent = `${item.day} ${mInfo.gen} ${YEAR}`;
    polWeekday.textContent = weekday;
    polSignature.textContent = `${CONFIG.names || 'Ульяна и Женя'} • ${YEAR}`;
    polDemoTag.classList.toggle('hidden', !item.isDemo);

    polCaption.textContent = item.caption || `${item.day} ${mInfo.gen} • запомнили этот день`;
    polFileHint.textContent = item.isDemo ? 'пример карточки' : item.filename;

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

    syncMusicDucking();

    const total = activeDayItems.length;
    const isMulti = total > 1;
    polPrev.classList.toggle('hidden', !isMulti);
    polNext.classList.toggle('hidden', !isMulti);
    polCounter.classList.toggle('hidden', !isMulti);
    polDots.classList.toggle('hidden', !isMulti);

    if (isMulti) {
      polCounter.textContent = `${activeSlideIdx + 1} / ${total}`;
      polDots.innerHTML = '';
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className = 'media-dot' + (i === activeSlideIdx ? ' active' : '');
        dot.setAttribute('aria-label', `Фото ${i + 1}`);
        dot.addEventListener('click', () => {
          activeSlideIdx = i;
          renderPolaroidSlide();
        });
        polDots.appendChild(dot);
      }
    }
  }

  polVideo.addEventListener('play', syncMusicDucking);
  polVideo.addEventListener('pause', syncMusicDucking);
  polVideo.addEventListener('ended', syncMusicDucking);

  function openPolaroid(items, startIdx = 0) {
    activeDayItems = items;
    activeSlideIdx = startIdx;
    const tilt = ((items[0].day * 13) % 5 - 2) * 0.65;
    polaroidCard.style.setProperty('--card-tilt', isMobile ? '0deg' : `${tilt.toFixed(2)}deg`);
    renderPolaroidSlide();
    polaroidModal.classList.remove('hidden');
    polaroidModal.setAttribute('aria-hidden', 'false');
  }

  function closePolaroid() {
    polVideo.pause();
    polVideo.removeAttribute('src');
    syncMusicDucking();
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

  let swipeStartX = null;
  polFrame.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) swipeStartX = e.touches[0].clientX;
  }, { passive: true });
  polFrame.addEventListener('touchend', (e) => {
    if (swipeStartX === null) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(dx) > 42) {
      stepPolaroid(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // =====================================
  // ФИНАЛЬНАЯ СЦЕНА: СЕРДЦЕ ИЗ ФОТОГРАФИЙ
  // =====================================
  const HeartFinale = (() => {
    let fxRaf = null;
    let fxStars = [];
    let fxParticles = [];
    let timers = [];
    let isOpen = false;
    let assembled = false;
    let activeCards = [];

    function clearTimers() {
      for (const t of timers) clearTimeout(t);
      timers = [];
    }

    // Параметрическое сердце с равномерной разбивкой по длине дуги
    function sampleHeartArcPoints(count, cx, cy, scaleX, scaleY) {
      const denseN = 720;
      const raw = [];
      let totalLen = 0;

      for (let i = 0; i <= denseN; i++) {
        const t = (i / denseN) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        // Оптическое центрирование (верхушка и острый низ)
        const centeredY = hy - 2.3;
        const x = cx + hx * scaleX;
        const y = cy + centeredY * scaleY;
        if (i > 0) {
          const prev = raw[i - 1];
          totalLen += Math.hypot(x - prev.x, y - prev.y);
        }
        raw.push({ x, y, s: totalLen });
      }

      const result = [];
      let cursor = 0;
      for (let k = 0; k < count; k++) {
        const targetDist = (k / count) * totalLen;
        while (cursor < raw.length - 2 && raw[cursor + 1].s < targetDist) {
          cursor++;
        }
        const a = raw[cursor];
        const b = raw[cursor + 1];
        const span = b.s - a.s || 1;
        const frac = (targetDist - a.s) / span;
        result.push({
          x: a.x + (b.x - a.x) * frac,
          y: a.y + (b.y - a.y) * frac
        });
      }
      return result;
    }

    function resizeFxCanvas() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      finalFxCanvas.width = w * dpr;
      finalFxCanvas.height = h * dpr;
      finalFxCanvas.style.width = w + 'px';
      finalFxCanvas.style.height = h + 'px';
      finalFxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fxStars = [];
      const count = Math.min(110, Math.floor((w * h) / 9500));
      for (let i = 0; i < count; i++) {
        fxStars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.7 + Math.random() * 1.9,
          phase: Math.random() * Math.PI * 2,
          speed: 0.001 + Math.random() * 0.0022,
          tint: i % 5 === 0 ? '255, 224, 178' : (i % 7 === 0 ? '255, 190, 214' : '236, 244, 255')
        });
      }
    }

    function spawnCelebrationBurst() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w / 2;
      const cy = h * 0.49;
      const colors = ['#ff6b8b', '#ffd479', '#ff9db5', '#fff2d2', '#ff8566'];
      for (let i = 0; i < 64; i++) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 1.6 + Math.random() * 5.2;
        fxParticles.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 1.2,
          gravity: 0.055,
          life: 1,
          decay: 0.008 + Math.random() * 0.011,
          size: 3 + Math.random() * 4.5,
          color: colors[i % colors.length],
          isHeart: i % 6 === 0
        });
      }
    }

    function spawnAmbientEmber() {
      if (fxParticles.length > 130) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      fxParticles.push({
        x: Math.random() * w,
        y: h + 10,
        vx: (Math.random() - 0.5) * 0.55,
        vy: -0.45 - Math.random() * 0.75,
        gravity: -0.002,
        life: 0.85,
        decay: 0.0028 + Math.random() * 0.002,
        size: 1.5 + Math.random() * 2.5,
        color: Math.random() > 0.45 ? '#ffd485' : '#ff8fb0',
        isHeart: Math.random() > 0.82
      });
    }

    function drawMiniHeart(c, x, y, size) {
      c.save();
      c.translate(x, y);
      c.scale(size / 12, size / 12);
      c.beginPath();
      c.moveTo(0, 3);
      c.bezierCurveTo(-6, -2, -6, -8, 0, -4);
      c.bezierCurveTo(6, -8, 6, -2, 0, 3);
      c.fill();
      c.restore();
    }

    function tickFx(time) {
      if (!isOpen) {
        fxRaf = null;
        return;
      }
      const w = window.innerWidth;
      const h = window.innerHeight;
      finalFxCtx.clearRect(0, 0, w, h);

      // Звёзды
      for (const s of fxStars) {
        const a = 0.28 + 0.72 * Math.abs(Math.sin(time * s.speed + s.phase));
        finalFxCtx.fillStyle = `rgba(${s.tint}, ${a.toFixed(2)})`;
        finalFxCtx.beginPath();
        finalFxCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        finalFxCtx.fill();
      }

      if (Math.random() < 0.16) spawnAmbientEmber();

      // Частицы / конфетти / огоньки
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.life -= p.decay;
        if (p.life <= 0) {
          fxParticles.splice(i, 1);
          continue;
        }
        finalFxCtx.save();
        finalFxCtx.globalAlpha = Math.max(0, Math.min(1, p.life));
        finalFxCtx.fillStyle = p.color;
        if (p.isHeart) {
          drawMiniHeart(finalFxCtx, p.x, p.y, p.size * 2.2);
        } else {
          finalFxCtx.beginPath();
          finalFxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          finalFxCtx.fill();
        }
        finalFxCtx.restore();
      }

      fxRaf = requestAnimationFrame(tickFx);
    }

    function computeHeartGeometry(count) {
      const rect = heartStage.getBoundingClientRect();
      const sw = rect.width || Math.min(window.innerWidth * 0.92, 560);
      const sh = rect.height || Math.min(window.innerHeight * 0.62, 480);
      const mobileStage = sw < 480;

      const cardW = Math.round(Math.max(30, Math.min(mobileStage ? 42 : 56, Math.min(sw, sh) * (mobileStage ? 0.105 : 0.11))));
      const cardH = Math.round(cardW * 1.18);

      // Оставляем запас по краям под карточку и наклон
      const padX = cardW * 0.65 + 8;
      const padY = cardH * 0.65 + 10;
      const scaleX = (sw / 2 - padX) / 16;
      const scaleY = (sh / 2 - padY) / 15.2;
      const uniformScale = Math.max(5.5, Math.min(scaleX, scaleY));

      const pts = sampleHeartArcPoints(count, sw / 2, sh / 2, uniformScale, uniformScale);
      return { sw, sh, cardW, cardH, pts };
    }

    function buildAndAnimate(replay = false) {
      clearTimers();
      assembled = false;
      heartStage.classList.remove('assembled');
      heartCardsLayer.innerHTML = '';
      activeCards = [];

      const mobileHeart = window.innerWidth < 640;
      const maxCards = mobileHeart
        ? (CONFIG.heartMaxCardsMobile || 26)
        : (CONFIG.heartMaxCardsDesktop || 36);

      const items = MediaLoader.pickHeartItems(mediaStore, maxCards);
      const hasRealPhotos = mediaStore && mediaStore.totalPhotos > 0;
      finalDemoNote.classList.toggle('hidden', Boolean(hasRealPhotos) || items.length === 0);

      if (!items.length) {
        heartEmptyBox.classList.remove('hidden');
        return;
      }
      heartEmptyBox.classList.add('hidden');

      heartCenterSub.textContent = hasRealPhotos
        ? `${mediaStore.totalPhotos} фото • нажми на снимок`
        : 'примеры открыток • нажми на любую';

      const geom = computeHeartGeometry(items.length);
      heartStage.style.setProperty('--hc-w', `${geom.cardW}px`);
      heartStage.style.setProperty('--hc-h', `${geom.cardH}px`);

      items.forEach((item, i) => {
        const card = document.createElement('div');
        card.className = 'heart-card';

        const mediaWrap = document.createElement('div');
        mediaWrap.className = 'heart-card-media';

        if (item.type === 'video') {
          const vid = document.createElement('video');
          vid.src = item.url + '#t=0.1';
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = 'metadata';
          mediaWrap.appendChild(vid);

          const playBadge = document.createElement('div');
          playBadge.className = 'heart-card-play';
          playBadge.textContent = '▶';
          mediaWrap.appendChild(playBadge);
        } else {
          const img = document.createElement('img');
          img.src = item.url;
          img.alt = item.caption || MONTHS[item.month - 1].name;
          img.loading = 'eager';
          mediaWrap.appendChild(img);
        }

        card.appendChild(mediaWrap);

        // Старт снаружи круга с мягким разбросом
        const scatterAngle = (i / items.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const scatterDist = Math.max(geom.sw, geom.sh) * 0.85;
        const startX = geom.sw / 2 + Math.cos(scatterAngle) * scatterDist;
        const startY = geom.sh / 2 + Math.sin(scatterAngle) * scatterDist;
        const startRot = (Math.random() - 0.5) * 50;
        const finalRot = ((i * 7) % 11 - 5) * 1.4;

        card.style.left = `${startX.toFixed(1)}px`;
        card.style.top = `${startY.toFixed(1)}px`;
        card.style.transform = `translate(-50%, -50%) scale(0.45) rotate(${startRot.toFixed(1)}deg)`;
        card.style.opacity = '0';

        // Клик открывает полароид поверх сердца (и весь стек дня, если там несколько кадров)
        card.addEventListener('click', () => {
          const bucket = mediaStore ? mediaStore.months[item.month] : null;
          const dayStack = bucket && bucket.days[item.day] && bucket.days[item.day].length
            ? bucket.days[item.day]
            : [item];
          const foundIdx = Math.max(0, dayStack.findIndex(x => x.id === item.id));
          openPolaroid(dayStack, foundIdx);
        });

        heartCardsLayer.appendChild(card);
        activeCards.push({ el: card, rot: finalRot, idx: i });

        const delay = (replay ? 45 : 70) + i * (mobileHeart ? 52 : 44);
        timers.push(setTimeout(() => {
          const pt = geom.pts[i];
          card.style.left = `${pt.x.toFixed(1)}px`;
          card.style.top = `${pt.y.toFixed(1)}px`;
          card.style.transform = `translate(-50%, -50%) scale(1) rotate(${finalRot.toFixed(1)}deg)`;
          card.style.opacity = '1';
        }, delay));

        timers.push(setTimeout(() => {
          card.classList.add('is-landed');
        }, delay + 1080));
      });

      const doneDelay = 70 + items.length * (mobileHeart ? 52 : 44) + 920;
      timers.push(setTimeout(() => {
        assembled = true;
        heartStage.classList.add('assembled');
        spawnCelebrationBurst();
      }, doneDelay));
    }

    function relayoutIfOpen() {
      if (!isOpen || !activeCards.length) return;
      const geom = computeHeartGeometry(activeCards.length);
      heartStage.style.setProperty('--hc-w', `${geom.cardW}px`);
      heartStage.style.setProperty('--hc-h', `${geom.cardH}px`);
      activeCards.forEach((c, i) => {
        const pt = geom.pts[i];
        c.el.style.left = `${pt.x.toFixed(1)}px`;
        c.el.style.top = `${pt.y.toFixed(1)}px`;
        c.el.style.transform = `translate(-50%, -50%) scale(1) rotate(${c.rot.toFixed(1)}deg)`;
      });
    }

    function open() {
      isOpen = true;
      fxParticles = [];
      resizeFxCanvas();
      finalModal.classList.remove('hidden');
      finalModal.setAttribute('aria-hidden', 'false');
      BgMusic.autoStartIfAllowed();
      requestAnimationFrame(() => buildAndAnimate(false));
      if (!fxRaf) fxRaf = requestAnimationFrame(tickFx);
    }

    function close() {
      isOpen = false;
      clearTimers();
      if (fxRaf) {
        cancelAnimationFrame(fxRaf);
        fxRaf = null;
      }
      finalModal.classList.add('hidden');
      finalModal.setAttribute('aria-hidden', 'true');
    }

    function replay() {
      if (!isOpen) return;
      buildAndAnimate(true);
    }

    function handleResize() {
      if (!isOpen) return;
      resizeFxCanvas();
      relayoutIfOpen();
    }

    return { open, close, replay, handleResize, isOpen: () => isOpen };
  })();

  // Окно блокировки, если нажали финальный подарок до 12/12
  function openFinalLock() {
    const photosTotal = mediaStore ? mediaStore.totalPhotos : 0;
    const voicesTotal = mediaStore ? mediaStore.totalVoices : 0;
    lockPhotosCount.textContent = photosTotal;
    lockVoicesCount.textContent = voicesTotal;
    lockMonthsCount.textContent = `${visited.size}/12`;
    lockDesc.textContent = `Пройдено ${visited.size} из 12 месяцев. Открой оставшиеся месяцы на тропинке, чтобы собрать весь год, либо загляни в финал прямо сейчас.`;
    lockBgStatus.innerHTML = mediaStore && mediaStore.bgAudio
      ? `Фоновый трек готов: <code>${mediaStore.bgAudio.name}</code>`
      : 'Фоновая музыка: играет встроенная мелодия (или закинь <code>audio/bg.mp3</code>)';
    finalLockModal.classList.remove('hidden');
    finalLockModal.setAttribute('aria-hidden', 'false');
  }

  function closeFinalLock() {
    finalLockModal.classList.add('hidden');
    finalLockModal.setAttribute('aria-hidden', 'true');
  }

  function openFinalFlow(forcePreview = false) {
    if (visited.size >= 12 || forcePreview) {
      closeFinalLock();
      HeartFinale.open();
    } else {
      openFinalLock();
    }
  }

  // Новогоднее письмо
  function openLetter() {
    letterModal.classList.remove('hidden');
    letterModal.setAttribute('aria-hidden', 'false');
  }

  function closeLetter() {
    letterModal.classList.add('hidden');
    letterModal.setAttribute('aria-hidden', 'true');
  }

  // Обработчики модалок
  closeMonthBtn.addEventListener('click', closeMonthModal);
  monthModal.addEventListener('click', (e) => { if (e.target === monthModal) closeMonthModal(); });

  closePolaroidBtn.addEventListener('click', closePolaroid);
  polaroidModal.addEventListener('click', (e) => { if (e.target === polaroidModal) closePolaroid(); });

  closeFinalLockBtn.addEventListener('click', closeFinalLock);
  lockContinueBtn.addEventListener('click', closeFinalLock);
  lockOpenAnywayBtn.addEventListener('click', () => openFinalFlow(true));
  finalLockModal.addEventListener('click', (e) => { if (e.target === finalLockModal) closeFinalLock(); });

  closeFinalBtn.addEventListener('click', () => HeartFinale.close());
  replayHeartBtn.addEventListener('click', () => HeartFinale.replay());
  openLetterBtn.addEventListener('click', openLetter);

  closeLetterBtn.addEventListener('click', closeLetter);
  letterOkBtn.addEventListener('click', closeLetter);
  letterModal.addEventListener('click', (e) => { if (e.target === letterModal) closeLetter(); });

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
    if (!monthModal.classList.contains('hidden') && e.key === 'Escape') {
      closeMonthModal();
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
  }

  MediaLoader.loadAll(CONFIG).then(applyMediaStore).catch(() => {
    repoStatus.textContent = 'Демо-режим';
  });

  localFolderInput.addEventListener('change', async (e) => {
    if (!e.target.files || !e.target.files.length) return;
    repoStatus.textContent = 'Читаю папку...';
    const localStore = await MediaLoader.loadFromLocalFiles(e.target.files, CONFIG);
    applyMediaStore(localStore);
    showToast(`Загружено: ${localStore.totalPhotos} фото • ${localStore.totalVoices} голос.`);
    if (!monthModal.classList.contains('hidden') && openMonthIdx >= 0) {
      renderMonthCalendar(openMonthIdx);
    }
    if (HeartFinale.isOpen()) {
      HeartFinale.replay();
    }
  });

  exportManifestBtn.addEventListener('click', () => {
    if (!mediaStore) return;
    MediaLoader.exportManifestJson(mediaStore, YEAR);
    showToast('media.json сохранён. Закинь его в корень репы.');
  });

  // =====================================
  // ЗИМНЯЯ КАРТА И ПРОГУЛКА ПЕРСОНАЖЕЙ
  // =====================================
  function buildSmoothPath(pts) {
    const raw = [];
    const segSteps = 34;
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
        raw.push({ x, y, nodeAnchor: s === 0 ? i : -1 });
      }
    }
    raw.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y, nodeAnchor: pts.length - 1 });
    return raw;
  }

  function buildSceneLayout() {
    const parentW = canvas.parentElement.clientWidth || 960;
    isMobile = parentW < 640;
    width = Math.round(parentW);
    height = isMobile ? Math.round(Math.max(820, parentW * 2.05)) : Math.round(Math.min(640, parentW * 0.64));

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const coords = isMobile ? MOBILE_POINTS : DESKTOP_POINTS;
    nodes = coords.map((pt, idx) => {
      const isFinal = idx === 12;
      return {
        index: idx,
        isFinal,
        x: pt[0] * width,
        y: pt[1] * height,
        shortName: isFinal ? 'Финал' : MONTHS[idx].shortName,
        name: isFinal ? 'Финал года' : MONTHS[idx].name,
        folder: isFinal ? 'all' : MONTHS[idx].folder,
        sampleIdx: 0
      };
    });

    pathSamples = buildSmoothPath(nodes);
    nodes.forEach((n, idx) => {
      const found = pathSamples.findIndex(s => s.nodeAnchor === idx);
      n.sampleIdx = found >= 0 ? found : 0;
    });

    pathPos = nodes[currentNodeIdx].sampleIdx;
    targetPos = pathPos;

    decorItems = [];
    const horizonY = isMobile ? height * 0.13 : height * 0.24;

    decorItems.push({
      type: 'cabin',
      x: isMobile ? width * 0.80 : width * 0.14,
      y: horizonY + 8,
      scale: isMobile ? 0.82 : 1.05
    });

    const lampIndices = isMobile ? [1, 4, 7, 10] : [1, 4, 7, 10, 12];
    lampIndices.forEach((ni, i) => {
      const n = nodes[ni];
      const offsetX = (i % 2 === 0 ? -1 : 1) * (isMobile ? 42 : 48);
      decorItems.push({
        type: 'lamp',
        x: Math.max(26, Math.min(width - 26, n.x + offsetX)),
        y: n.y - 6,
        scale: isMobile ? 0.88 : 1
      });
    });

    decorItems.push({
      type: 'snowman',
      x: isMobile ? width * 0.14 : width * 0.88,
      y: isMobile ? height * 0.84 : height * 0.86,
      scale: isMobile ? 0.9 : 1.05
    });
    decorItems.push({
      type: 'snowman',
      x: isMobile ? width * 0.85 : width * 0.08,
      y: isMobile ? height * 0.43 : height * 0.37,
      scale: isMobile ? 0.85 : 0.95
    });

    const treeCount = isMobile ? 22 : 28;
    for (let i = 0; i < treeCount; i++) {
      const tx = ((i * 0.371 + 0.07) % 0.92 + 0.04) * width;
      const ty = horizonY + 14 + ((i * 0.618) % 0.94) * (height - horizonY - 28);
      let tooClose = false;
      for (let j = 0; j < pathSamples.length; j += 4) {
        const dx = tx - pathSamples[j].x;
        const dy = ty - pathSamples[j].y;
        if (dx * dx + dy * dy < (isMobile ? 46 * 46 : 52 * 52)) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose) {
        decorItems.push({
          type: 'tree',
          x: tx,
          y: ty,
          scale: (0.72 + ((i * 17) % 10) * 0.045) * (isMobile ? 0.88 : 1),
          seed: i * 1.7
        });
      }
    }

    fgFlakes.length = 0;
    for (let i = 0; i < (isMobile ? 45 : 65); i++) {
      fgFlakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.2,
        vy: 0.45 + Math.random() * 0.9,
        vx: -0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resizeBgSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
    bgFlakes.length = 0;
    const count = Math.min(90, Math.floor(window.innerWidth / 12));
    for (let i = 0; i < count; i++) {
      bgFlakes.push({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        r: 0.9 + Math.random() * 2.1,
        vy: 0.35 + Math.random() * 0.8,
        drift: Math.random() * Math.PI * 2
      });
    }
  }

  function spawnHeartBurst(x, y, count = 6) {
    for (let i = 0; i < count; i++) {
      hearts.push({
        x: x + (Math.random() - 0.5) * 32,
        y: y - 40 + (Math.random() - 0.5) * 14,
        vy: -0.7 - Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.8,
        alpha: 1,
        size: 10 + Math.random() * 7
      });
    }
  }

  function openNode(idx) {
    if (nodes[idx].isFinal) openFinalFlow(false);
    else renderMonthCalendar(idx);
  }

  function walkToNode(idx) {
    walkHint.classList.add('fade');
    pendingNodeIdx = idx;
    targetPos = nodes[idx].sampleIdx;
    if (Math.abs(targetPos - pathPos) < 1) {
      currentNodeIdx = idx;
      pendingNodeIdx = null;
      spawnHeartBurst(nodes[idx].x, nodes[idx].y);
      openNode(idx);
    }
  }

  function getCanvasCoords(evt) {
    const rect = canvas.getBoundingClientRect();
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * width,
      y: ((clientY - rect.top) / rect.height) * height
    };
  }

  function findHitNode(x, y) {
    const radius = isMobile ? 34 : 30;
    for (let i = 0; i < nodes.length; i++) {
      const dx = x - nodes[i].x;
      const dy = y - (nodes[i].y - 6);
      if (dx * dx + dy * dy <= radius * radius) return i;
    }
    return -1;
  }

  canvas.addEventListener('mousemove', (e) => {
    const pt = getCanvasCoords(e);
    hoveredIdx = findHitNode(pt.x, pt.y);
    canvas.style.cursor = hoveredIdx >= 0 ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (e) => {
    const pt = getCanvasCoords(e);
    const hit = findHitNode(pt.x, pt.y);
    if (hit >= 0) walkToNode(hit);
  });

  finalBtn.addEventListener('click', () => walkToNode(12));
  resetBtn.addEventListener('click', () => {
    visited.clear();
    saveVisited();
    currentNodeIdx = 0;
    pathPos = nodes[0].sampleIdx;
    targetPos = pathPos;
    pendingNodeIdx = null;
    locationLabel.textContent = 'Сейчас: Старт (Январь)';
    showToast('Прогресс сброшен');
  });

  let lastStepMark = 0;

  function renderFrame(time) {
    snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    snowCtx.fillStyle = 'rgba(235, 245, 255, 0.58)';
    for (const f of bgFlakes) {
      f.y += f.vy;
      f.x += Math.sin(time * 0.0008 + f.drift) * 0.35;
      if (f.y > snowCanvas.height + 4) {
        f.y = -4;
        f.x = Math.random() * snowCanvas.width;
      }
      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fill();
    }

    let isWalking = false;
    const diff = targetPos - pathPos;
    if (Math.abs(diff) > 0.6) {
      isWalking = true;
      const prevPt = pathSamples[Math.floor(pathPos)];
      const speed = Math.min(2.6, Math.max(1.1, Math.abs(diff) * 0.06));
      pathPos += Math.sign(diff) * speed;
      const curPt = pathSamples[Math.max(0, Math.min(pathSamples.length - 1, Math.floor(pathPos)))];

      if (curPt.x - prevPt.x > 0.15) facingDir = 1;
      else if (curPt.x - prevPt.x < -0.15) facingDir = -1;

      walkPhase += 0.24;

      if (time - lastStepMark > 110) {
        lastStepMark = time;
        footprints.push({ x: curPt.x - 8, y: curPt.y + 2, alpha: 0.45 });
        footprints.push({ x: curPt.x + 12, y: curPt.y + 5, alpha: 0.45 });
        if (footprints.length > 50) footprints.splice(0, 2);
      }
    } else if (pendingNodeIdx !== null) {
      pathPos = targetPos;
      currentNodeIdx = pendingNodeIdx;
      const arrived = pendingNodeIdx;
      pendingNodeIdx = null;
      spawnHeartBurst(nodes[arrived].x, nodes[arrived].y);
      openNode(arrived);
    }

    const sampleIndex = Math.max(0, Math.min(pathSamples.length - 1, Math.round(pathPos)));
    const charAnchor = pathSamples[sampleIndex] || { x: width / 2, y: height / 2 };

    WinterArt.drawBackdrop(ctx, width, height, time, isMobile);
    WinterArt.drawSnowTrail(ctx, pathSamples);

    for (let i = footprints.length - 1; i >= 0; i--) {
      const fp = footprints[i];
      fp.alpha -= 0.0012;
      if (fp.alpha <= 0) {
        footprints.splice(i, 1);
        continue;
      }
      ctx.fillStyle = `rgba(110, 142, 185, ${fp.alpha})`;
      ctx.beginPath();
      ctx.ellipse(fp.x, fp.y, 3.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    let nextUnvisited = -1;
    for (let i = 0; i < 12; i++) {
      if (!visited.has(i)) {
        nextUnvisited = i;
        break;
      }
    }

    const renderQueue = [];
    decorItems.forEach(item => {
      renderQueue.push({
        y: item.y,
        draw: () => {
          if (item.type === 'cabin') WinterArt.drawCabin(ctx, item.x, item.y, item.scale, time);
          else if (item.type === 'tree') WinterArt.drawTree(ctx, item.x, item.y, item.scale, item.seed, time);
          else if (item.type === 'lamp') WinterArt.drawLamp(ctx, item.x, item.y, item.scale, time);
          else if (item.type === 'snowman') WinterArt.drawSnowman(ctx, item.x, item.y, item.scale);
        }
      });
    });

    nodes.forEach((node, idx) => {
      renderQueue.push({
        y: node.y,
        draw: () => {
          if (node.isFinal) {
            WinterArt.drawFinalGift(ctx, node, visited.size >= 12, hoveredIdx === idx, time);
          } else {
            const b = mediaStore ? mediaStore.months[idx + 1] : null;
            WinterArt.drawCheckpoint(ctx, node, {
              visited: visited.has(idx),
              current: currentNodeIdx === idx && !isWalking,
              hovered: hoveredIdx === idx,
              isNext: idx === nextUnvisited,
              photoCount: b && !b.isDemo ? b.items.length : 0,
              hasVoice: Boolean(b && b.voice && b.voice.url),
              isReal: Boolean(b && !b.isDemo && b.items.length > 0)
            }, time);
          }
        }
      });
    });

    const pairScale = isMobile ? 0.94 : 1.04;
    const zhenyaX = charAnchor.x - 13;
    const zhenyaY = charAnchor.y + 4;
    const ulyanaX = charAnchor.x + 14;
    const ulyanaY = charAnchor.y + 7;

    renderQueue.push({
      y: zhenyaY,
      draw: () => WinterArt.drawCharacter(ctx, 'zhenya', zhenyaX, zhenyaY, facingDir, walkPhase, isWalking, time, pairScale)
    });
    renderQueue.push({
      y: ulyanaY,
      draw: () => WinterArt.drawCharacter(ctx, 'ulyana', ulyanaX, ulyanaY, facingDir, walkPhase + 0.5, isWalking, time, pairScale)
    });

    renderQueue.sort((a, b) => a.y - b.y);
    renderQueue.forEach(entry => entry.draw());

    for (let i = hearts.length - 1; i >= 0; i--) {
      const h = hearts[i];
      h.x += h.vx;
      h.y += h.vy;
      h.alpha -= 0.015;
      if (h.alpha <= 0) {
        hearts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = h.alpha;
      ctx.font = `${h.size}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('❤️', h.x, h.y);
      ctx.restore();
    }

    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    for (const f of fgFlakes) {
      f.y += f.vy;
      f.x += f.vx + Math.sin(time * 0.0012 + f.phase) * 0.35;
      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(renderFrame);
  }

  saveVisited();
  resizeBgSnow();
  buildSceneLayout();

  window.addEventListener('resize', () => {
    resizeBgSnow();
    buildSceneLayout();
    HeartFinale.handleResize();
  });

  requestAnimationFrame(renderFrame);
})();
