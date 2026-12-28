// Автоподгрузка фото/видео/аудио из GitHub Pages, media.json или локальной папки + пиксельные демо-открытки
window.MediaLoader = (() => {
  const PHOTO_EXT = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif']);
  const VIDEO_EXT = new Set(['mp4', 'webm', 'mov', 'm4v']);
  const AUDIO_EXT = new Set(['mp3', 'm4a', 'ogg', 'wav', 'aac', 'opus']);
  const IGNORED_FILES = new Set(['.gitkeep', '.ds_store', 'thumbs.db', 'desktop.ini']);

  const MONTH_NAMES_NOM = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];

  const MONTH_ALIAS = {
    jan: 1, january: 1, янв: 1, январь: 1,
    feb: 2, february: 2, фев: 2, февраль: 2,
    mar: 3, march: 3, мар: 3, март: 3,
    apr: 4, april: 4, апр: 4, апрель: 4,
    may: 5, май: 5, мая: 5,
    jun: 6, june: 6, июн: 6, июнь: 6,
    jul: 7, july: 7, июл: 7, июль: 7,
    aug: 8, august: 8, авг: 8, август: 8,
    sep: 9, sept: 9, september: 9, сен: 9, сентябрь: 9,
    oct: 10, october: 10, окт: 10, октябрь: 10,
    nov: 11, november: 11, ноя: 11, ноябрь: 11,
    dec: 12, december: 12, дек: 12, декабрь: 12
  };

  let activeObjectUrls = [];

  function revokeObjectUrls() {
    for (const url of activeObjectUrls) {
      try { URL.revokeObjectURL(url); } catch (_) {}
    }
    activeObjectUrls = [];
  }

  function daysInMonth(year, month1) {
    return new Date(year, month1, 0).getDate();
  }

  function getExt(filename) {
    const dot = filename.lastIndexOf('.');
    return dot >= 0 ? filename.slice(dot + 1).toLowerCase() : '';
  }

  function stripExt(filename) {
    const dot = filename.lastIndexOf('.');
    return dot >= 0 ? filename.slice(0, dot) : filename;
  }

  function encodeRepoPath(relPath) {
    return relPath.split('/').map(part => encodeURIComponent(part)).join('/');
  }

  function prettifyCaption(raw) {
    if (!raw) return '';
    const s = raw.replace(/[_]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s.,\-]+|[\s\-]+$/g, '');
    if (!s) return '';
    if (/^\d+$/.test(s)) return '';
    if (/^(img|pxl|dsc|vid|mov|photo|pic|image|video|screenshot|wa|telegram)[\s\-_]*\d*$/i.test(s)) return '';
    if (/^\d{4}[\-\s]?\d{2}[\-\s]?\d{2}[\s\-_]*\d{4,6}$/.test(s)) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function parseMediaFilename(filename, month1, year) {
    const maxDay = daysInMonth(year, month1);
    const base = stripExt(filename).trim();

    let day = null;
    let seq = 0;
    let rawCaption = base;

    let m = base.match(/(?:^|\D)(20\d{2})[\-_.]?(0?[1-9]|1[0-2])[\-_.]?(0?[1-9]|[12]\d|3[01])(?:\D|$)(.*)/);
    if (m) {
      const candidateDay = parseInt(m[3], 10);
      if (candidateDay >= 1 && candidateDay <= maxDay) {
        day = candidateDay;
        const tail = (m[4] || '').replace(/^[\s\-_.]+/, '');
        rawCaption = tail.replace(/^\d{2}[\-_.]?\d{2}[\-_.]?\d{2}(?:[\-_.]\d+)?\s*/, '');
      }
    }

    if (day === null) {
      m = base.match(/^(\d{1,2})\.(0?[1-9]|1[0-2])(?:\.20\d{2})?(?:[\s\-_]+(.*))?$/);
      if (m) {
        const d = parseInt(m[1], 10);
        if (d >= 1 && d <= maxDay) {
          day = d;
          rawCaption = m[3] || '';
        }
      }
    }

    if (day === null) {
      m = base.match(/^(\d{1,2})[\-_](\d{1,2})(?:[\s\-_]+(.*))?$/);
      if (m) {
        const d = parseInt(m[1], 10);
        const s = parseInt(m[2], 10);
        if (d >= 1 && d <= maxDay) {
          day = d;
          seq = s;
          rawCaption = m[3] || '';
        }
      }
    }

    if (day === null) {
      m = base.match(/^(\d{1,2})(?:[\s\-_]+(.*))?$/);
      if (m) {
        const d = parseInt(m[1], 10);
        if (d >= 1 && d <= maxDay) {
          day = d;
          rawCaption = m[2] || '';
        }
      }
    }

    return {
      day,
      seq,
      caption: prettifyCaption(rawCaption)
    };
  }

  function parseAudioMonth(filename) {
    const base = stripExt(filename).toLowerCase().trim();
    if (/^(final|finale|end|finish|финал|djo)/.test(base)) {
      return 'final';
    }
    if (/^(bg|background|music|theme|song|ost|фон|музыка)/.test(base)) {
      return 'bg';
    }
    const numMatch = base.match(/^(0?[1-9]|1[0-2])(?:[\s\-_.]|$)/);
    if (numMatch) {
      return parseInt(numMatch[1], 10);
    }
    for (const [alias, mNum] of Object.entries(MONTH_ALIAS)) {
      if (base === alias || base.startsWith(alias + '_') || base.startsWith(alias + '-') || base.startsWith(alias + ' ')) {
        return mNum;
      }
    }
    return null;
  }

  function createEmptyStore() {
    const months = {};
    for (let m = 1; m <= 12; m++) {
      months[m] = {
        month: m,
        folder: String(m).padStart(2, '0'),
        days: {},
        items: [],
        voice: null,
        isDemo: false
      };
    }
    return {
      source: 'demo',
      sourceLabel: 'демо-режим',
      months,
      bgAudio: null,
      finalAudio: null,
      totalPhotos: 0,
      totalVoices: 0,
      manifestEntries: []
    };
  }

  // Пиксельные сезонные демо-открытки (shape-rendering="crispEdges")
  function makeBouquetDemoSvg() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">
      <rect x="0" y="0" width="32" height="32" fill="#2c1929"/>
      <rect x="0" y="0" width="32" height="16" fill="#3e2138"/>
      <rect x="4" y="4" width="1" height="1" fill="#ffe6a3"/>
      <rect x="26" y="6" width="1" height="1" fill="#ffb8d0"/>
      <rect x="8" y="9" width="1" height="1" fill="#fff"/>
      <rect x="23" y="12" width="1" height="1" fill="#ffe6a3"/>
      <rect x="12" y="18" width="8" height="10" fill="#e6cfa8"/>
      <rect x="13" y="20" width="6" height="8" fill="#d1b588"/>
      <rect x="11" y="17" width="10" height="3" fill="#f2dfc0"/>
      <rect x="14" y="21" width="4" height="2" fill="#ff5c82"/>
      <rect x="15" y="23" width="2" height="3" fill="#e63963"/>
      <rect x="9" y="13" width="14" height="5" fill="#2b734a"/>
      <rect x="10" y="14" width="12" height="3" fill="#3b9460"/>
      <rect x="10" y="9" width="4" height="4" fill="#ff547a"/>
      <rect x="11" y="10" width="2" height="2" fill="#ff9eb5"/>
      <rect x="18" y="9" width="4" height="4" fill="#ff547a"/>
      <rect x="19" y="10" width="2" height="2" fill="#ff9eb5"/>
      <rect x="14" y="7" width="4" height="4" fill="#ff7a9c"/>
      <rect x="15" y="8" width="2" height="2" fill="#fff0f4"/>
      <rect x="13" y="11" width="6" height="4" fill="#e63963"/>
      <rect x="15" y="12" width="2" height="2" fill="#ffd466"/>
      <rect x="8" y="11" width="3" height="3" fill="#ffc2d6"/>
      <rect x="21" y="11" width="3" height="3" fill="#ffc2d6"/>
      <rect x="5" y="26" width="2" height="1" fill="#ff7ba0"/>
      <rect x="25" y="25" width="2" height="1" fill="#ffd466"/>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function makePixelDemoSvg(month1, variant) {
    const season = (month1 === 12 || month1 <= 2) ? 'winter'
      : (month1 <= 5) ? 'spring'
      : (month1 <= 8) ? 'summer' : 'autumn';

    let body = '';
    if (season === 'winter') {
      body = `
        <rect x="0" y="0" width="32" height="14" fill="#232c47"/>
        <rect x="0" y="14" width="32" height="6" fill="#3b486b"/>
        <rect x="23" y="4" width="4" height="4" fill="#fff0b0"/>
        <rect x="24" y="4" width="3" height="3" fill="#232c47"/>
        <rect x="5" y="4" width="1" height="1" fill="#fff"/>
        <rect x="12" y="7" width="1" height="1" fill="#d9e4ff"/>
        <rect x="18" y="3" width="1" height="1" fill="#fff"/>
        <rect x="0" y="20" width="32" height="12" fill="#d4dae8"/>
        <rect x="0" y="19" width="32" height="1" fill="#f0f4fc"/>
        <rect x="6" y="12" width="4" height="8" fill="#1e4f3f"/>
        <rect x="5" y="16" width="6" height="4" fill="#15382d"/>
        <rect x="7" y="11" width="2" height="2" fill="#eef4fc"/>
        <rect x="22" y="14" width="6" height="6" fill="#7c4c39"/>
        <rect x="21" y="12" width="8" height="2" fill="#eef4fc"/>
        <rect x="24" y="16" width="2" height="2" fill="#ffd95a"/>
        <rect x="14" y="18" width="2" height="2" fill="#292c36"/>
        <rect x="17" y="18" width="2" height="2" fill="#838b99"/>
        <rect x="10" y="10" width="1" height="1" fill="#fff"/>
        <rect x="20" y="8" width="1" height="1" fill="#fff"/>
        <rect x="3" y="13" width="1" height="1" fill="#fff"/>
      `;
    } else if (season === 'spring') {
      body = `
        <rect x="0" y="0" width="32" height="12" fill="#6a78b0"/>
        <rect x="0" y="12" width="32" height="7" fill="#c79bb8"/>
        <rect x="21" y="6" width="5" height="5" fill="#ffe69c"/>
        <rect x="0" y="19" width="32" height="13" fill="#6fa66a"/>
        <rect x="0" y="19" width="32" height="2" fill="#8cc27e"/>
        <rect x="6" y="14" width="2" height="8" fill="#5e3e2c"/>
        <rect x="3" y="9" width="8" height="6" fill="#f5b3cb"/>
        <rect x="4" y="10" width="6" height="3" fill="#ffd9e6"/>
        <rect x="20" y="23" width="2" height="2" fill="#ffd966"/>
        <rect x="12" y="25" width="2" height="2" fill="#ff96b5"/>
        <rect x="25" y="21" width="2" height="2" fill="#fff"/>
      `;
    } else if (season === 'summer') {
      body = `
        <rect x="0" y="0" width="32" height="10" fill="#4f98bd"/>
        <rect x="0" y="10" width="32" height="9" fill="#f0a875"/>
        <rect x="12" y="13" width="8" height="6" fill="#ffe694"/>
        <rect x="0" y="19" width="32" height="13" fill="#2c6f8a"/>
        <rect x="12" y="20" width="8" height="1" fill="#ffe694"/>
        <rect x="10" y="22" width="12" height="1" fill="#ffc97a"/>
        <rect x="13" y="25" width="6" height="1" fill="#ffd885"/>
        <rect x="0" y="28" width="32" height="4" fill="#d9c293"/>
      `;
    } else {
      body = `
        <rect x="0" y="0" width="32" height="12" fill="#5a435c"/>
        <rect x="0" y="12" width="32" height="8" fill="#b86b49"/>
        <rect x="5" y="7" width="4" height="4" fill="#ffe6a3"/>
        <rect x="0" y="20" width="32" height="12" fill="#8c5439"/>
        <rect x="0" y="19" width="32" height="2" fill="#c97b3e"/>
        <rect x="22" y="13" width="2" height="8" fill="#4f3224"/>
        <rect x="19" y="8" width="8" height="6" fill="#e67e35"/>
        <rect x="20" y="9" width="5" height="3" fill="#f7c454"/>
        <rect x="6" y="23" width="2" height="2" fill="#f5c051"/>
        <rect x="13" y="25" width="2" height="2" fill="#d9444c"/>
        <rect x="18" y="24" width="2" height="2" fill="#f08a38"/>
      `;
    }

    if (variant % 2 === 0) {
      body += `<rect x="3" y="26" width="3" height="2" fill="#ff5c77"/><rect x="4" y="28" width="1" height="1" fill="#ff5c77"/>`;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges">${body}</svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  const DEMO_SCENES = {
    1: [
      { day: 3, caption: 'Первый январский вечер и тёплый чай' },
      { day: 14, caption: 'Вечерняя прогулка по заснеженным улицам' },
      { day: 14, caption: 'Ещё один смешной кадр с того же дня' },
      { day: 25, caption: 'Поймали красивый морозный закат' }
    ],
    2: [
      { day: 14, caption: 'Наш тёплый февраль!' },
      { day: 21, caption: 'Греемся кофе после прогулки' }
    ],
    3: [
      { day: 8, caption: 'Первое весеннее солнце' },
      { day: 22, caption: 'Стало заметно теплее гулять' }
    ],
    4: [
      { day: 12, caption: 'Долгая прогулка без пуховиков' },
      { day: 26, caption: 'Вечерние огни города' }
    ],
    5: [
      { day: 9, caption: 'Тёплый майский вечер' },
      { day: 15, caption: 'Тот самый букет с твоего дня рождения ♥', isBouquetDemo: true },
      { day: 24, caption: 'Закат над парком' }
    ],
    6: [
      { day: 11, caption: 'Начало лета и поздние прогулки' },
      { day: 27, caption: 'Самый длинный светлый день' }
    ],
    7: [
      { day: 7, caption: 'Летний чилл на всю катушку' },
      { day: 19, caption: 'Спонтанная фотка на закате' }
    ],
    8: [
      { day: 10, caption: 'Тёплые августовские вечера' },
      { day: 28, caption: 'Ловим последние дни лета' }
    ],
    9: [
      { day: 5, caption: 'Первая осень, всё золотое' },
      { day: 18, caption: 'Любимая погода для прогулок' }
    ],
    10: [
      { day: 11, caption: 'Достали худи и тёплые куртки' },
      { day: 25, caption: 'Шуршим листьями в парке' }
    ],
    11: [
      { day: 8, caption: 'Первый серьёзный холод' },
      { day: 23, caption: 'Дома особенно уютно в ноябре' }
    ],
    12: [
      { day: 6, caption: 'По городу уже горят гирлянды' },
      { day: 20, caption: 'Собираем наш год в одно воспоминание' },
      { day: 20, caption: 'Дальше только круче!' }
    ]
  };

  function populateDemoForEmptyMonths(store, year) {
    for (let m = 1; m <= 12; m++) {
      const bucket = store.months[m];
      if (bucket.items.length > 0) continue;
      const templates = DEMO_SCENES[m] || [];
      bucket.isDemo = true;
      templates.forEach((tpl, i) => {
        const item = {
          id: `demo-${m}-${i}`,
          month: m,
          day: Math.min(tpl.day, daysInMonth(year, m)),
          seq: i,
          type: 'photo',
          url: tpl.isBouquetDemo ? makeBouquetDemoSvg() : makePixelDemoSvg(m, i + 1),
          filename: `demo_${String(m).padStart(2, '0')}_${tpl.day}.svg`,
          caption: tpl.caption,
          isDemo: true
        };
        if (!bucket.days[item.day]) bucket.days[item.day] = [];
        bucket.days[item.day].push(item);
        bucket.items.push(item);
      });
    }
  }

  function assembleStore(rawFiles, source, sourceLabel, config) {
    const year = config.year || 2026;
    const captionsMap = config.captions || {};
    const store = createEmptyStore();
    store.source = source;
    store.sourceLabel = sourceLabel;

    const sidecarTexts = {};
    const pendingUndated = {};
    for (let m = 1; m <= 12; m++) pendingUndated[m] = [];

    const manifestEntries = [];
    let fallbackBgAudio = null;

    for (const file of rawFiles) {
      const normPath = file.path.replace(/\\/g, '/').replace(/^\.?\//, '');
      const parts = normPath.split('/');
      const name = parts[parts.length - 1];
      if (!name || IGNORED_FILES.has(name.toLowerCase())) continue;

      const ext = getExt(name);

      const pm = normPath.match(/(?:^|\/)photos\/(0?[1-9]|1[0-2])\/([^/]+)$/i);
      if (pm) {
        const mNum = parseInt(pm[1], 10);
        const fname = pm[2];
        const fKey = `${String(mNum).padStart(2, '0')}/${stripExt(fname).toLowerCase()}`;

        if (ext === 'txt' && file.textContent) {
          sidecarTexts[fKey] = file.textContent.trim();
          continue;
        }

        const isPhoto = PHOTO_EXT.has(ext);
        const isVideo = VIDEO_EXT.has(ext);
        if (!isPhoto && !isVideo) continue;

        const parsed = parseMediaFilename(fname, mNum, year);
        const overrideCaption =
          captionsMap[`${String(mNum).padStart(2, '0')}/${fname}`] ||
          captionsMap[normPath] ||
          '';

        const entry = {
          id: `${mNum}-${fname}`,
          month: mNum,
          day: parsed.day,
          seq: parsed.seq,
          type: isVideo ? 'video' : 'photo',
          url: file.url,
          relPath: normPath,
          filename: fname,
          sidecarKey: fKey,
          caption: overrideCaption || parsed.caption,
          isDemo: false
        };

        manifestEntries.push({
          path: `photos/${String(mNum).padStart(2, '0')}/${fname}`
        });

        if (entry.day === null) {
          pendingUndated[mNum].push(entry);
        } else {
          const b = store.months[mNum];
          if (!b.days[entry.day]) b.days[entry.day] = [];
          b.days[entry.day].push(entry);
          b.items.push(entry);
        }
        continue;
      }

      const am = normPath.match(/(?:^|\/)audio\/([^/]+)$/i);
      if (am && AUDIO_EXT.has(ext)) {
        const fname = am[1];
        const target = parseAudioMonth(fname);
        manifestEntries.push({ path: `audio/${fname}` });

        if (target === 'final' && !store.finalAudio) {
          store.finalAudio = { url: file.url, name: fname, relPath: normPath, isDemo: false };
        } else if (target === 'bg' && !store.bgAudio) {
          store.bgAudio = { url: file.url, name: fname, relPath: normPath, isDemo: false };
        } else if (typeof target === 'number' && !store.months[target].voice) {
          store.months[target].voice = {
            url: file.url,
            name: fname,
            relPath: normPath,
            isDemo: false
          };
          store.totalVoices++;
        } else if (target === null && !fallbackBgAudio) {
          fallbackBgAudio = { url: file.url, name: fname, relPath: normPath, isDemo: false };
        }
      }
    }

    for (let m = 1; m <= 12; m++) {
      for (const item of store.months[m].items) {
        if (!item.caption && sidecarTexts[item.sidecarKey]) {
          item.caption = sidecarTexts[item.sidecarKey];
        }
      }
    }

    const spreadSlots = [3, 7, 11, 15, 19, 23, 27, 2, 5, 9, 13, 17, 21, 25, 28, 1, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 29, 30, 31];
    for (let m = 1; m <= 12; m++) {
      const bucket = store.months[m];
      const maxDay = daysInMonth(year, m);
      const list = pendingUndated[m].sort((a, b) => a.filename.localeCompare(b.filename, 'ru'));

      for (const item of list) {
        if (!item.caption && sidecarTexts[item.sidecarKey]) {
          item.caption = sidecarTexts[item.sidecarKey];
        }
        let assigned = spreadSlots.find(d => d <= maxDay && !bucket.days[d]);
        if (!assigned) assigned = Math.min(maxDay, (bucket.items.length % maxDay) + 1);
        item.day = assigned;
        if (!bucket.days[assigned]) bucket.days[assigned] = [];
        bucket.days[assigned].push(item);
        bucket.items.push(item);
      }

      for (const d of Object.keys(bucket.days)) {
        bucket.days[d].sort((a, b) => (a.seq - b.seq) || a.filename.localeCompare(b.filename, 'ru'));
      }
      bucket.items.sort((a, b) => (a.day - b.day) || (a.seq - b.seq) || a.filename.localeCompare(b.filename, 'ru'));
      store.totalPhotos += bucket.items.length;
    }

    if (!store.bgAudio && fallbackBgAudio) {
      store.bgAudio = fallbackBgAudio;
    }

    store.manifestEntries = manifestEntries.sort((a, b) => a.path.localeCompare(b.path, 'ru'));

    if (config.showDemoWhenEmpty) {
      populateDemoForEmptyMonths(store, year);
    }

    if (store.totalPhotos === 0 && store.totalVoices === 0 && !store.bgAudio && !store.finalAudio) {
      store.source = 'demo';
      store.sourceLabel = config.showDemoWhenEmpty ? 'демо-режим' : 'пусто';
    }

    return store;
  }

  function detectGitHubRepo(config) {
    if (config.githubOwner && config.githubRepo) {
      return {
        owner: config.githubOwner.trim(),
        repo: config.githubRepo.trim(),
        branch: (config.githubBranch || '').trim()
      };
    }
    const host = window.location.hostname || '';
    const match = host.match(/^([^.]+)\.github\.io$/i);
    if (!match) return null;

    const owner = match[1];
    const segs = window.location.pathname.split('/').filter(Boolean);
    const first = segs[0] || '';
    const repo = (!first || first.includes('.')) ? `${owner}.github.io` : first;
    return { owner, repo, branch: (config.githubBranch || '').trim() };
  }

  async function loadFromManifest(config) {
    const res = await fetch('./media.json', { cache: 'no-store' });
    if (!res.ok) return null;
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data.files) ? data.files : []);
    if (!list.length) return null;

    const rawFiles = list
      .map(entry => (typeof entry === 'string' ? entry : entry.path))
      .filter(Boolean)
      .map(p => ({
        path: p,
        url: './' + encodeRepoPath(p.replace(/^\.?\//, ''))
      }));

    const store = assembleStore(rawFiles, 'manifest', 'media.json', config);
    if (store.totalPhotos > 0 || store.totalVoices > 0 || store.bgAudio || store.finalAudio) {
      store.sourceLabel = `${store.totalPhotos} фото • ${store.totalVoices} голос${(store.bgAudio || store.finalAudio) ? ' • ♫' : ''}`;
    }
    return store;
  }

  async function fetchGitHubTree(owner, repo, branch) {
    const cacheKey = `uj_gh_tree_${owner}_${repo}_${branch || 'HEAD'}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 5 * 60 * 1000 && Array.isArray(parsed.paths)) {
          return parsed.paths;
        }
      }
    } catch (_) {}

    const branches = branch ? [branch] : ['HEAD', 'main', 'master', 'gh-pages'];
    for (const br of branches) {
      const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/trees/${encodeURIComponent(br)}?recursive=1`;
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const json = await res.json();
        if (Array.isArray(json.tree)) {
          const paths = json.tree
            .filter(node => node.type === 'blob' && /^(photos|audio)\//i.test(node.path))
            .map(node => node.path);
          try {
            sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), paths }));
          } catch (_) {}
          return paths;
        }
      } catch (_) {}
    }
    return null;
  }

  async function loadAll(config) {
    if (window.location.protocol !== 'file:') {
      try {
        const manifestStore = await loadFromManifest(config);
        if (manifestStore) return manifestStore;
      } catch (_) {}

      const gh = detectGitHubRepo(config);
      if (gh) {
        const paths = await fetchGitHubTree(gh.owner, gh.repo, gh.branch);
        if (paths) {
          const rawFiles = paths.map(p => ({
            path: p,
            url: './' + encodeRepoPath(p)
          }));
          const store = assembleStore(rawFiles, 'github', 'GitHub', config);
          if (store.totalPhotos > 0 || store.totalVoices > 0 || store.bgAudio || store.finalAudio) {
            store.sourceLabel = `GitHub: ${store.totalPhotos} фото • ${store.totalVoices} голос${(store.bgAudio || store.finalAudio) ? ' • ♫' : ''}`;
          }
          return store;
        }
      }
    }

    return assembleStore([], 'demo', 'демо-режим', config);
  }

  async function loadFromLocalFiles(fileList, config) {
    revokeObjectUrls();
    const rawFiles = [];

    for (const file of Array.from(fileList)) {
      let rel = (file.webkitRelativePath || file.name).replace(/\\/g, '/');

      if (!/(^|\/)(photos|audio)\//i.test(rel)) {
        const monthOnly = rel.match(/(?:^|\/)(0?[1-9]|1[0-2])\/([^/]+)$/);
        if (monthOnly) {
          rel = `photos/${String(parseInt(monthOnly[1], 10)).padStart(2, '0')}/${monthOnly[2]}`;
        } else if (AUDIO_EXT.has(getExt(file.name))) {
          rel = `audio/${file.name}`;
        }
      }

      const ext = getExt(file.name);
      if (ext === 'txt' && file.size < 20000) {
        try {
          const txt = await file.text();
          rawFiles.push({ path: rel, url: '', textContent: txt });
        } catch (_) {}
        continue;
      }

      if (PHOTO_EXT.has(ext) || VIDEO_EXT.has(ext) || AUDIO_EXT.has(ext)) {
        const objUrl = URL.createObjectURL(file);
        activeObjectUrls.push(objUrl);
        rawFiles.push({ path: rel, url: objUrl });
      }
    }

    const store = assembleStore(rawFiles, 'local', 'локально', config);
    if (store.totalPhotos > 0 || store.totalVoices > 0 || store.bgAudio || store.finalAudio) {
      store.sourceLabel = `локально: ${store.totalPhotos} фото • ${store.totalVoices} голос${(store.bgAudio || store.finalAudio) ? ' • ♫' : ''}`;
    }
    return store;
  }

  function exportManifestJson(store, year) {
    const payload = {
      year: year || 2026,
      generatedAt: new Date().toISOString(),
      files: store.manifestEntries.map(e => e.path)
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'media.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function pickHeartItems(store, maxCount) {
    if (!store) return [];
    const target = Math.max(8, maxCount || 32);
    const hasReal = store.totalPhotos > 0;
    const buckets = [];
    for (let m = 1; m <= 12; m++) {
      const list = store.months[m].items.filter(it => (hasReal ? !it.isDemo : true));
      if (list.length > 0) buckets.push(list);
    }
    if (!buckets.length) return [];

    const picked = [];
    let round = 0;
    while (picked.length < target) {
      let added = false;
      for (const b of buckets) {
        if (round < b.length) {
          picked.push(b[round]);
          added = true;
          if (picked.length >= target) break;
        }
      }
      if (!added) break;
      round++;
    }

    const basePool = picked.slice();
    let idx = 0;
    while (picked.length < target && basePool.length > 0) {
      picked.push(basePool[idx % basePool.length]);
      idx++;
    }
    return picked;
  }

  return {
    MONTH_NAMES_NOM,
    daysInMonth,
    loadAll,
    loadFromLocalFiles,
    exportManifestJson,
    parseMediaFilename,
    pickHeartItems
  };
})();
