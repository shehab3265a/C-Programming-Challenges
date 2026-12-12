(function (global) {
  'use strict';

  const FEED_CACHE_KEY = 'c_challenges_live_feed_v4';
  const FEED_TTL_MS = 15 * 60 * 1000;
  const SOLVED_STORAGE_KEY = 'c_challenges_solved_ids_v1';
  const BOOKMARK_STORAGE_KEY = 'c_challenges_bookmarked_ids_v1';
  const CUSTOM_KATAS_KEY = 'c_challenges_custom_katas_v1';

  const TRACK_KEYS = [
    'basics',
    'conditions',
    'loops',
    'functions',
    'arrays',
    'strings',
    'pointers',
    'algorithms'
  ];

  const TRACK_META = {
    basics: { index: 0, title: 'الأساسيات وأنواع البيانات', en: 'Data Types & Basics' },
    conditions: { index: 1, title: 'الجمل الشرطية والتحكم', en: 'Selection Control' },
    loops: { index: 2, title: 'الحلقات التكرارية', en: 'Iteration / Loops' },
    functions: { index: 3, title: 'الدوال والاستدعاء الذاتي', en: 'Functions & Recursion' },
    arrays: { index: 4, title: 'المصفوفات أحادية وثنائية البعد', en: 'Arrays (1D & 2D)' },
    strings: { index: 5, title: 'السلاسل النصية في C', en: 'C Strings' },
    pointers: { index: 6, title: 'المؤشرات والتركيبات والذاكرة', en: 'Pointers & Structures' },
    algorithms: { index: 7, title: 'الخوارزميات والبحث والترتيب', en: 'Sorting & Searching' }
  };

  function safeHttpsUrl(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      const parsed = new URL(raw);
      return parsed.protocol === 'https:' ? parsed.toString() : null;
    } catch {
      return null;
    }
  }

  function readJsonStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJsonStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function normalizeBuiltinSections(programmingData) {
    if (!Array.isArray(programmingData)) return [];
    const items = [];
    programmingData.forEach((section, secIdx) => {
      const category = TRACK_KEYS[secIdx] || 'basics';
      (section.questions || []).forEach((q, qIdx) => {
        const diff = q.level === 'hard' ? 'hard' : q.level === 'medium' ? 'medium' : 'easy';
        items.push({
          id: `builtin-${secIdx + 1}-${qIdx + 1}`,
          source: 'builtin',
          sourceLabel: 'تحديات C الأساسية',
          language: 'c',
          languages: ['c'],
          category,
          title: q.q,
          description: `تمرين عملي في مسار ${TRACK_META[category]?.title || section.title} مع كود C نموذجي جاهز للتشغيل.`,
          difficulty: diff,
          difficultyLabel: diff === 'easy' ? 'سهل' : diff === 'medium' ? 'متوسط' : 'صعب',
          tags: [q.platform || 'C', TRACK_META[category]?.en || section.title],
          url: null,
          solution: q.a || null,
          sectionIndex: secIdx,
          updatedAt: null
        });
      });
    });
    return items;
  }

  async function fetchLiveChallenges({ force = false } = {}) {
    const cached = readJsonStorage(FEED_CACHE_KEY, null);
    if (!force && cached && cached.expiresAt && Date.now() < cached.expiresAt && Array.isArray(cached.items)) {
      return {
        items: cached.items,
        sourcesStatus: cached.sourcesStatus || {},
        lastUpdated: cached.lastUpdated,
        fromClientCache: true
      };
    }

    try {
      const endpoint = force ? '/api/challenges?refresh=1' : '/api/challenges';
      const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const payload = {
        items: Array.isArray(data.items) ? data.items : [],
        sourcesStatus: data.sourcesStatus || {},
        lastUpdated: data.lastUpdated || new Date().toISOString(),
        expiresAt: Date.now() + FEED_TTL_MS
      };
      writeJsonStorage(FEED_CACHE_KEY, payload);
      return {
        items: payload.items,
        sourcesStatus: payload.sourcesStatus,
        lastUpdated: payload.lastUpdated,
        fromClientCache: false
      };
    } catch (err) {
      try {
        const staticRes = await fetch('./data/curated-feed.json', { headers: { Accept: 'application/json' } });
        if (staticRes.ok) {
          const staticData = await staticRes.json();
          if (Array.isArray(staticData.items)) {
            const payload = {
              items: staticData.items,
              sourcesStatus: staticData.sourcesStatus || {},
              lastUpdated: staticData.lastUpdated || new Date().toISOString(),
              expiresAt: Date.now() + FEED_TTL_MS
            };
            writeJsonStorage(FEED_CACHE_KEY, payload);
            return {
              items: payload.items,
              sourcesStatus: payload.sourcesStatus,
              lastUpdated: payload.lastUpdated,
              fromClientCache: false
            };
          }
        }
      } catch {
        // Ignore missing static fallback
      }

      if (cached && Array.isArray(cached.items)) {
        return {
          items: cached.items,
          sourcesStatus: cached.sourcesStatus || {},
          lastUpdated: cached.lastUpdated,
          fromClientCache: true,
          staleError: err.message
        };
      }
      return {
        items: [],
        sourcesStatus: {
          codeforces: { ok: false, count: 0 },
          codewars: { ok: false, count: 0 },
          geeksforgeeks: { ok: false, count: 0 }
        },
        lastUpdated: null,
        error: err.message
      };
    }
  }

  async function lookupCodewarsKata(slug) {
    const clean = String(slug || '').trim().toLowerCase();
    if (!/^[a-z0-9-]{1,80}$/.test(clean)) {
      throw new Error('أدخل اسم Slug صحيح من Codewars مثل: multiply أو valid-braces');
    }
    const res = await fetch(`/api/codewars/lookup?slug=${encodeURIComponent(clean)}`);
    const data = await res.json();
    if (!res.ok || !data.item) {
      throw new Error(data.error || 'تعذر العثور على هذا التحدي في Codewars');
    }
    const existing = getCustomKatas();
    const filtered = existing.filter((k) => k.id !== data.item.id);
    filtered.unshift(data.item);
    writeJsonStorage(CUSTOM_KATAS_KEY, filtered.slice(0, 30));
    return data.item;
  }

  function getCustomKatas() {
    const list = readJsonStorage(CUSTOM_KATAS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function getSolvedIds() {
    const arr = readJsonStorage(SOLVED_STORAGE_KEY, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function toggleSolvedId(id) {
    const set = getSolvedIds();
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    writeJsonStorage(SOLVED_STORAGE_KEY, [...set]);
    return set;
  }

  function getBookmarkedIds() {
    const arr = readJsonStorage(BOOKMARK_STORAGE_KEY, []);
    return new Set(Array.isArray(arr) ? arr : []);
  }

  function toggleBookmarkedId(id) {
    const set = getBookmarkedIds();
    if (set.has(id)) {
      set.delete(id);
    } else {
      set.add(id);
    }
    writeJsonStorage(BOOKMARK_STORAGE_KEY, [...set]);
    return set;
  }

  const detailMemoryCache = new Map();

  async function fetchChallengeDetail(id) {
    const cleanId = String(id || '').trim();
    if (!cleanId) throw new Error('Missing challenge id');
    if (detailMemoryCache.has(cleanId)) {
      return detailMemoryCache.get(cleanId);
    }
    const res = await fetch(`/api/challenge-detail?id=${encodeURIComponent(cleanId)}`, {
      headers: { Accept: 'application/json' }
    });
    const data = await res.json();
    if (!res.ok || !data.detail) {
      throw new Error(data.error || 'تعذر جلب تفاصيل السؤال من المصدر');
    }
    detailMemoryCache.set(cleanId, data.detail);
    return data.detail;
  }

  global.ChallengeHubAPI = {
    TRACK_KEYS,
    TRACK_META,
    safeHttpsUrl,
    normalizeBuiltinSections,
    fetchLiveChallenges,
    lookupCodewarsKata,
    fetchChallengeDetail,
    getCustomKatas,
    getSolvedIds,
    toggleSolvedId,
    getBookmarkedIds,
    toggleBookmarkedId
  };
})(window);
