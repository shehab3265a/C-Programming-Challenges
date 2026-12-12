import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const CACHE_FILE = path.resolve(__dirname, '../../data/curated-feed.json');

export const TRACKS = [
  { key: 'basics', index: 0, language: 'c', title: '1. Data Types & Basics', arTitle: 'الأساسيات وأنواع البيانات', description: 'أنواع البيانات، المدخلات والمخرجات، والعمليات الحسابية في C' },
  { key: 'conditions', index: 1, language: 'c', title: '2. Selection Control', arTitle: 'الجمل الشرطية والتحكم', description: 'جمل if/else و switch-case والمنطق الشرطي' },
  { key: 'loops', index: 2, language: 'c', title: '3. Iteration / Loops', arTitle: 'الحلقات التكرارية', description: 'حلقات for و while و do-while ومعالجة الأرقام' },
  { key: 'functions', index: 3, language: 'c', title: '4. Functions & Recursion', arTitle: 'الدوال والاستدعاء الذاتي', description: 'كتابة الدوال وإعادة الاستخدام والاستدعاء الذاتي Recursion' },
  { key: 'arrays', index: 4, language: 'c', title: '5. Arrays (1D & 2D)', arTitle: 'المصفوفات أحادية وثنائية البعد', description: 'المصفوفات والمصفوفات الثنائية والعمليات عليها' },
  { key: 'strings', index: 5, language: 'c', title: '6. C Strings', arTitle: 'السلاسل النصية في C', description: 'معالجة النصوص، strlen، والمحارف Null-terminated Strings' },
  { key: 'pointers', index: 6, language: 'c', title: '7. Pointers & Structures', arTitle: 'المؤشرات والتركيبات والذاكرة', description: 'المؤشرات، malloc/free، والتركيبات Structs' },
  { key: 'algorithms', index: 7, language: 'c', title: '8. Sorting & Searching', arTitle: 'الخوارزميات والبحث والترتيب', description: 'خوارزميات البحث والفرز وحل المشكلات المتقدمة' },
  { key: 'csharp-oop-classes', language: 'csharp', title: '1. C# Classes & Constructors', arTitle: 'الأصناف والكائنات والبُناة في C#', description: 'بناء الأصناف، تعدد البُناة، والأعضاء static' },
  { key: 'csharp-oop-encapsulation', language: 'csharp', title: '2. C# Encapsulation & Properties', arTitle: 'التغليف والخصائص في C#', description: 'تطبيق التغليف عبر Properties و Indexers و Records' },
  { key: 'csharp-oop-inheritance', language: 'csharp', title: '3. C# Inheritance & Polymorphism', arTitle: 'الوراثة وتعدد الأشكال في C#', description: 'وراثة الأصناف، استدعاء base، و virtual/override' },
  { key: 'csharp-oop-abstraction', language: 'csharp', title: '4. C# Abstraction & Interfaces', arTitle: 'التجريد والواجهات في C#', description: 'الأصناف المجردة والواجهات وأنماط التصميم' },
  { key: 'java-oop-classes', language: 'java', title: '1. Java Classes & Constructors', arTitle: 'الأصناف والكائنات والبُناة في Java', description: 'تعريف الأصناف، this()، والأعضاء static' },
  { key: 'java-oop-encapsulation', language: 'java', title: '2. Java Encapsulation & Immutability', arTitle: 'التغليف وحماية البيانات في Java', description: 'المعدّلات private، Getters/Setters، والأصناف الثابتة' },
  { key: 'java-oop-inheritance', language: 'java', title: '3. Java Inheritance & Polymorphism', arTitle: 'الوراثة وتعدد الأشكال في Java', description: 'الوراثة بـ extends و super وإعادة التعريف @Override' },
  { key: 'java-oop-abstraction', language: 'java', title: '4. Java Abstraction & Interfaces', arTitle: 'التجريد والواجهات في Java', description: 'الأصناف المجردة والواجهات والـ Strategy و Singleton' }
];

const SOURCE_LABELS = {
  builtin: 'تحديات المنصة الأساسية',
  codeforces: 'Codeforces',
  codewars: 'Codewars (Katas)',
  geeksforgeeks: 'GeeksforGeeks'
};

const CODEWARS_SLUGS = [
  'multiply',
  'even-or-odd',
  'sum-of-positive',
  'reversed-strings',
  'convert-a-number-to-a-string',
  'find-the-smallest-integer-in-the-array',
  'counting-sheep-dot-dot-dot',
  'abbreviate-a-two-word-name',
  'vowel-count',
  'disemvowel-trolls',
  'square-every-digit',
  'highest-and-lowest',
  'descending-order',
  'youre-a-square',
  'isograms',
  'exes-and-ohs',
  'credit-card-mask',
  'sum-of-two-lowest-positive-integers',
  'binary-addition',
  'is-a-number-prime',
  'array-dot-diff',
  'stop-gninnips-my-sdrow',
  'playing-with-cubes-i',
  'object-oriented-piracy',
  'classic-hello-world'
];

const MEM_CACHE = {
  items: null,
  sourcesStatus: null,
  lastUpdated: null,
  expiresAt: 0,
  inFlight: null
};

const CACHE_TTL_MS = 30 * 60 * 1000;
let lastManualRefresh = 0;

function safeHttpsUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl));
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

function decodeBasicEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripMarkdownAndHtml(raw, maxLen = 240) {
  const cleaned = decodeBasicEntities(String(raw || ''))
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#*_`~>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 1).trim()}…`;
}

function mapTagsToCategory(tags = [], title = '', preferredLang = 'c') {
  const hay = `${tags.join(' ')} ${title}`.toLowerCase();
  if (preferredLang === 'csharp' && /oop|class|object|struct|inherit|poly|interface|abstract|encap|property|cube|piracy/.test(hay)) {
    if (/abstract|interface|pattern/.test(hay)) return 'csharp-oop-abstraction';
    if (/inherit|poly|override|virtual/.test(hay)) return 'csharp-oop-inheritance';
    if (/encap|property|private|getter/.test(hay)) return 'csharp-oop-encapsulation';
    return 'csharp-oop-classes';
  }
  if (preferredLang === 'java' && /oop|class|object|inherit|poly|interface|abstract|encap|cube|piracy/.test(hay)) {
    if (/abstract|interface|pattern/.test(hay)) return 'java-oop-abstraction';
    if (/inherit|poly|override|extends/.test(hay)) return 'java-oop-inheritance';
    if (/encap|private|getter|setter/.test(hay)) return 'java-oop-encapsulation';
    return 'java-oop-classes';
  }
  if (/pointer|struct|memory|malloc|linked|tree|reference/.test(hay)) return 'pointers';
  if (/string|char|word|palindrome|vowel|text|isogram|anagram/.test(hay)) return 'strings';
  if (/array|matrix|matrices|grid|list|subarray/.test(hay)) return 'arrays';
  if (/sort|search|binary search|dp|greedy|graph|two pointers|algorithm/.test(hay)) return 'algorithms';
  if (/recurs|function|factorial|fibonacci|gcd|lcm|prime/.test(hay)) return 'functions';
  if (/loop|iteration|series|digit|reverse|for|while/.test(hay)) return 'loops';
  if (/if|switch|condition|boolean|branch|leap|grade/.test(hay)) return 'conditions';
  return 'basics';
}

function mapCodeforcesDifficulty(rating) {
  if (!rating || rating <= 1000) return { difficulty: 'easy', label: rating ? `${rating}` : '800' };
  if (rating <= 1400) return { difficulty: 'medium', label: `${rating}` };
  return { difficulty: 'hard', label: `${rating}` };
}

function mapCodewarsDifficulty(rankId) {
  if (typeof rankId !== 'number') return { difficulty: 'medium', label: 'Kata' };
  const kyu = Math.abs(rankId);
  if (kyu >= 7) return { difficulty: 'easy', label: `${kyu} kyu` };
  if (kyu >= 5) return { difficulty: 'medium', label: `${kyu} kyu` };
  return { difficulty: 'hard', label: `${kyu} kyu` };
}

function mapGfgDifficulty(rawDiff = '') {
  const d = String(rawDiff).toLowerCase();
  if (d.includes('school') || d.includes('basic') || d.includes('easy')) {
    return { difficulty: 'easy', label: rawDiff || 'Basic' };
  }
  if (d.includes('medium')) {
    return { difficulty: 'medium', label: 'Medium' };
  }
  return { difficulty: 'hard', label: rawDiff || 'Hard' };
}

async function fetchCodeforcesChallenges() {
  const url = 'https://codeforces.com/api/problemset.problems?tags=implementation';
  const res = await fetch(url, {
    headers: { 'User-Agent': 'C-Programming-Challenges-Platform/2.0' },
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) throw new Error(`Codeforces HTTP ${res.status}`);
  const data = await res.json();
  if (data.status !== 'OK' || !data.result?.problems) {
    throw new Error('Invalid Codeforces response');
  }

  const statsMap = new Map();
  for (const s of data.result.problemStatistics || []) {
    statsMap.set(`${s.contestId}-${s.index}`, s.solvedCount || 0);
  }

  const withStats = data.result.problems
    .filter((p) => p.contestId && p.index && p.name && p.rating && p.rating >= 800 && p.rating <= 1900)
    .map((p) => ({
      ...p,
      solvedCount: statsMap.get(`${p.contestId}-${p.index}`) || 0
    }))
    .sort((a, b) => b.solvedCount - a.solvedCount);

  const easy = withStats.filter((p) => p.rating <= 1000).slice(0, 12);
  const medium = withStats.filter((p) => p.rating > 1000 && p.rating <= 1400).slice(0, 12);
  const hard = withStats.filter((p) => p.rating > 1400).slice(0, 8);
  const selected = [...easy, ...medium, ...hard];

  const now = new Date().toISOString();
  return selected.map((p) => {
    const diff = mapCodeforcesDifficulty(p.rating);
    const problemUrl = safeHttpsUrl(`https://codeforces.com/problemset/problem/${p.contestId}/${p.index}`);
    return {
      id: `cf-${p.contestId}-${p.index}`,
      source: 'codeforces',
      sourceLabel: SOURCE_LABELS.codeforces,
      language: 'multi',
      languages: ['c', 'csharp', 'java'],
      category: mapTagsToCategory(p.tags || [], p.name, 'c'),
      title: `${p.contestId}${p.index}: ${p.name}`,
      description: `مسألة برمجية من Codeforces بتصنيف صعوبة ${diff.label}، تم حلها بواسطة ${p.solvedCount.toLocaleString('en-US')} مبرمج. صالحة للحل بلغات C و C# و Java.`,
      difficulty: diff.difficulty,
      difficultyLabel: `Rating ${diff.label}`,
      tags: (p.tags || []).slice(0, 4),
      url: problemUrl,
      solution: null,
      solvedCount: p.solvedCount,
      updatedAt: now
    };
  });
}

export async function fetchSingleCodewarsKata(slug) {
  const cleanSlug = String(slug || '').trim().toLowerCase();
  if (!/^[a-z0-9-]{1,80}$/.test(cleanSlug)) {
    throw new Error('Invalid Codewars kata slug');
  }
  const apiUrl = `https://www.codewars.com/api/v1/code-challenges/${encodeURIComponent(cleanSlug)}`;
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': 'C-Programming-Challenges-Platform/2.0' },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`Codewars HTTP ${res.status}`);
  const kata = await res.json();
  const diff = mapCodewarsDifficulty(kata.rank?.id);
  const kataUrl = safeHttpsUrl(kata.url) || `https://www.codewars.com/kata/${encodeURIComponent(kata.slug || cleanSlug)}`;
  const supportedLangs = Array.isArray(kata.languages)
    ? kata.languages.filter((l) => l === 'c' || l === 'csharp' || l === 'java')
    : ['c'];
  const languages = supportedLangs.length > 0 ? supportedLangs : ['c', 'csharp', 'java'];
  const primaryLang = languages.length === 1 ? languages[0] : (languages.includes('c') ? 'c' : languages[0]);

  const langTags = languages.map((l) => (l === 'csharp' ? 'C#' : l === 'java' ? 'Java' : 'C'));

  return {
    id: `cw-${kata.slug || kata.id || cleanSlug}`,
    source: 'codewars',
    sourceLabel: SOURCE_LABELS.codewars,
    language: languages.length > 1 ? 'multi' : primaryLang,
    languages,
    category: mapTagsToCategory(kata.tags || [], kata.name || cleanSlug, primaryLang),
    title: kata.name || cleanSlug,
    description: stripMarkdownAndHtml(kata.description, 220) || 'تحدي Kata برمجي تفاعلي من منصة Codewars.',
    difficulty: diff.difficulty,
    difficultyLabel: diff.label,
    tags: [...(kata.tags || []).slice(0, 2), ...langTags].slice(0, 4),
    url: kataUrl,
    solution: null,
    solvedCount: kata.totalCompleted || 0,
    updatedAt: new Date().toISOString()
  };
}

async function fetchCodewarsChallenges() {
  const settled = await Promise.allSettled(
    CODEWARS_SLUGS.map((slug) => fetchSingleCodewarsKata(slug))
  );
  const items = settled
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);

  if (items.length === 0) {
    throw new Error('No Codewars katas could be retrieved');
  }
  return items;
}

async function fetchGeeksforGeeksChallenges() {
  const items = [];
  const now = new Date().toISOString();

  // 1) GFG Practice API for C and Java
  const apiQueries = [
    { lang: 'c', langLabel: 'C', url: 'https://practiceapi.geeksforgeeks.org/api/vr/problems/?pageMode=explore&page=1&sortBy=submissions&category=C' },
    { lang: 'java', langLabel: 'Java', url: 'https://practiceapi.geeksforgeeks.org/api/vr/problems/?pageMode=explore&page=1&sortBy=submissions&category=Java' }
  ];

  const apiResults = await Promise.allSettled(
    apiQueries.map((q) => fetch(q.url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(7000) }))
  );

  for (let idx = 0; idx < apiResults.length; idx++) {
    const r = apiResults[idx];
    const q = apiQueries[idx];
    if (r.status === 'fulfilled' && r.value.ok) {
      try {
        const json = await r.value.json();
        for (const p of (json.results || []).slice(0, 14)) {
          const diff = mapGfgDifficulty(p.difficulty);
          const problemUrl = safeHttpsUrl(`https://www.geeksforgeeks.org/problems/${encodeURIComponent(p.slug)}/1`);
          const topicTags = Array.isArray(p.tags?.topic_tags) ? p.tags.topic_tags : [];
          items.push({
            id: `gfg-${q.lang}-${p.id}`,
            source: 'geeksforgeeks',
            sourceLabel: SOURCE_LABELS.geeksforgeeks,
            language: q.lang,
            languages: [q.lang],
            category: mapTagsToCategory(topicTags, p.problem_name, q.lang),
            title: `${p.problem_name} (${q.langLabel})`,
            description: `تحدي برمجي عملي من منصة GeeksforGeeks بلغة ${q.langLabel} (نسبة الدقة ${p.accuracy || '—'}، عدد المحاولات ${p.total_submissions || '—'}).`,
            difficulty: diff.difficulty,
            difficultyLabel: diff.label,
            tags: topicTags.slice(0, 2).length ? [...topicTags.slice(0, 2), q.langLabel] : [q.langLabel, diff.label],
            url: problemUrl,
            solution: null,
            solvedCount: p.total_submissions || 0,
            updatedAt: now
          });
        }
      } catch (err) {
        console.warn(`[GFG ${q.langLabel} parse]`, err.message);
      }
    }
  }

  // 2) Live GeeksforGeeks C Programming & C# OOP articles
  try {
    const pageRes = await fetch('https://www.geeksforgeeks.org/c/c-programming-examples/', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(7000)
    });
    if (pageRes.ok) {
      const html = await pageRes.text();
      const urls = [...new Set([...html.matchAll(/https:\/\/www\.geeksforgeeks\.org\/c\/(c-program-[a-z0-9-]+)\//gi)].map((m) => m[0]))];
      for (const rawUrl of urls.slice(0, 12)) {
        const cleanUrl = safeHttpsUrl(rawUrl);
        if (!cleanUrl) continue;
        const slug = rawUrl.split('/').filter(Boolean).pop() || '';
        const prettyTitle = slug
          .replace(/^c-program-to-/, 'C Program: ')
          .replace(/^c-program-/, 'C Program: ')
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        const category = mapTagsToCategory([], prettyTitle, 'c');
        items.push({
          id: `gfg-ex-${slug}`,
          source: 'geeksforgeeks',
          sourceLabel: SOURCE_LABELS.geeksforgeeks,
          language: 'c',
          languages: ['c'],
          category,
          title: prettyTitle,
          description: 'مثال وتمرين مشروح خطوة بخطوة بلغة C من موسوعة GeeksforGeeks.',
          difficulty: category === 'pointers' || category === 'algorithms' ? 'hard' : category === 'basics' ? 'easy' : 'medium',
          difficultyLabel: 'Example + Code',
          tags: ['GeeksforGeeks', 'C', category],
          url: cleanUrl,
          solution: null,
          updatedAt: now
        });
      }
    }
  } catch (err) {
    console.warn('[GFG Examples]', err.message);
  }

  // 3) Live GeeksforGeeks C# OOP examples
  try {
    const csPageRes = await fetch('https://www.geeksforgeeks.org/c-sharp/csharp-object-oriented-programming/', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(7000)
    });
    if (csPageRes.ok) {
      const html = await csPageRes.text();
      const urls = [...new Set([...html.matchAll(/https:\/\/www\.geeksforgeeks\.org\/c-sharp\/(c-sharp-[a-z0-9-]+)\//gi)].map((m) => m[0]))]
        .filter((u) => /class|object|inherit|polymorphism|encapsulation|abstraction|interface|constructor/i.test(u));
      for (const rawUrl of urls.slice(0, 10)) {
        const cleanUrl = safeHttpsUrl(rawUrl);
        if (!cleanUrl) continue;
        const slug = rawUrl.split('/').filter(Boolean).pop() || '';
        const prettyTitle = slug
          .replace(/^c-sharp-/, 'C# OOP: ')
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        const category = mapTagsToCategory(['oop'], prettyTitle, 'csharp');
        items.push({
          id: `gfg-cs-${slug}`,
          source: 'geeksforgeeks',
          sourceLabel: SOURCE_LABELS.geeksforgeeks,
          language: 'csharp',
          languages: ['csharp'],
          category,
          title: prettyTitle,
          description: 'شرح وتطبيق عملي لمفاهيم OOP في لغة C# من GeeksforGeeks.',
          difficulty: category.includes('abstraction') ? 'hard' : category.includes('classes') ? 'easy' : 'medium',
          difficultyLabel: 'C# OOP Guide',
          tags: ['GeeksforGeeks', 'C#', 'OOP'],
          url: cleanUrl,
          solution: null,
          updatedAt: now
        });
      }
    }
  } catch (err) {
    console.warn('[GFG C# OOP]', err.message);
  }

  if (items.length === 0) {
    throw new Error('No GeeksforGeeks items retrieved');
  }
  return items;
}

async function readDiskCache() {
  try {
    const raw = await fs.readFile(CACHE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.items) && parsed.items.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore missing cache
  }
  return null;
}

async function writeDiskCache(payload) {
  try {
    await fs.mkdir(path.dirname(CACHE_FILE), { recursive: true });
    await fs.writeFile(CACHE_FILE, JSON.stringify(payload, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Cache Write]', err.message);
  }
}

export async function syncExternalSources({ force = false } = {}) {
  const now = Date.now();
  if (!force && MEM_CACHE.items && now < MEM_CACHE.expiresAt) {
    return {
      items: MEM_CACHE.items,
      sourcesStatus: MEM_CACHE.sourcesStatus,
      lastUpdated: MEM_CACHE.lastUpdated,
      fromCache: true
    };
  }

  if (force && now - lastManualRefresh < 8000 && MEM_CACHE.items) {
    return {
      items: MEM_CACHE.items,
      sourcesStatus: MEM_CACHE.sourcesStatus,
      lastUpdated: MEM_CACHE.lastUpdated,
      fromCache: true
    };
  }

  if (MEM_CACHE.inFlight) {
    return MEM_CACHE.inFlight;
  }

  if (force) lastManualRefresh = now;

  MEM_CACHE.inFlight = (async () => {
    const diskFallback = await readDiskCache();
    const settled = await Promise.allSettled([
      fetchCodeforcesChallenges(),
      fetchCodewarsChallenges(),
      fetchGeeksforGeeksChallenges()
    ]);

    const names = ['codeforces', 'codewars', 'geeksforgeeks'];
    const sourcesStatus = {};
    const combined = [];

    settled.forEach((result, i) => {
      const name = names[i];
      if (result.status === 'fulfilled') {
        combined.push(...result.value);
        sourcesStatus[name] = {
          ok: true,
          count: result.value.length,
          mode: 'live'
        };
      } else {
        const cachedForSource = (diskFallback?.items || []).filter((it) => it.source === name);
        if (cachedForSource.length > 0) {
          combined.push(...cachedForSource);
          sourcesStatus[name] = {
            ok: true,
            count: cachedForSource.length,
            mode: 'cached-fallback',
            error: result.reason?.message || 'Fetch failed'
          };
        } else {
          sourcesStatus[name] = {
            ok: false,
            count: 0,
            mode: 'unavailable',
            error: result.reason?.message || 'Fetch failed'
          };
        }
      }
    });

    const lastUpdated = new Date().toISOString();
    const payload = {
      items: combined,
      sourcesStatus,
      lastUpdated
    };

    MEM_CACHE.items = combined;
    MEM_CACHE.sourcesStatus = sourcesStatus;
    MEM_CACHE.lastUpdated = lastUpdated;
    MEM_CACHE.expiresAt = Date.now() + CACHE_TTL_MS;

    if (combined.length > 0) {
      await writeDiskCache(payload);
    }

    return {
      ...payload,
      fromCache: false
    };
  })();

  try {
    return await MEM_CACHE.inFlight;
  } finally {
    MEM_CACHE.inFlight = null;
  }
}

const DETAIL_CACHE = new Map();
const DETAIL_TTL_MS = 60 * 60 * 1000;

function htmlToSafeBlocks(rawHtml) {
  const html = String(rawHtml || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const blocks = [];
  const tokenRe = /<(h[1-4]|p|li|pre)[^>]*>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = tokenRe.exec(html)) !== null) {
    const tag = match[1].toLowerCase();
    const inner = match[2];
    const cleanText = decodeBasicEntities(
      inner.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ')
    )
      .replace(/[ \t]+/g, ' ')
      .replace(/\n\s+/g, '\n')
      .trim();

    if (!cleanText || /^advertisement$/i.test(cleanText)) continue;
    if (tag === 'pre') {
      blocks.push({ type: 'code', text: decodeBasicEntities(inner.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).trim() });
    } else if (tag === 'li') {
      blocks.push({ type: 'li', text: cleanText });
    } else if (tag.startsWith('h')) {
      blocks.push({ type: 'heading', text: cleanText });
    } else {
      blocks.push({ type: 'p', text: cleanText });
    }
  }

  if (blocks.length === 0) {
    const plain = stripMarkdownAndHtml(html, 1200);
    if (plain) blocks.push({ type: 'p', text: plain });
  }
  return blocks.slice(0, 18);
}

function markdownToSafeBlocks(markdown, preferredLangs = ['c', 'csharp', 'java']) {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let inCode = false;
  let codeLines = [];
  let skipLangBlock = false;

  for (const line of lines) {
    const trimmed = line.trim();
    const condMatch = trimmed.match(/^~~~if(-not)?:(.+)$/i);
    if (condMatch) {
      const isNegated = Boolean(condMatch[1]);
      const langs = condMatch[2].split(',').map((s) => s.trim().toLowerCase());
      const hasMatch = langs.some((l) => preferredLangs.includes(l));
      skipLangBlock = isNegated ? hasMatch : !hasMatch;
      continue;
    }
    if (trimmed === '~~~') {
      skipLangBlock = false;
      continue;
    }
    if (skipLangBlock) continue;

    if (trimmed.startsWith('```')) {
      if (inCode) {
        if (codeLines.length > 0) {
          blocks.push({ type: 'code', text: codeLines.join('\n') });
        }
        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      continue;
    }

    if (!trimmed) continue;
    const clean = trimmed
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/^#{1,6}\s*/, '')
      .replace(/[*_~]/g, '')
      .trim();

    if (clean) {
      if (/^[-*]\s+/.test(trimmed)) {
        blocks.push({ type: 'li', text: clean.replace(/^[-*]\s+/, '') });
      } else {
        blocks.push({ type: 'p', text: clean });
      }
    }
  }

  return blocks.slice(0, 20);
}

async function fetchGeeksforGeeksDetail(item) {
  const url = safeHttpsUrl(item.url);
  if (!url || !url.startsWith('https://www.geeksforgeeks.org/')) {
    throw new Error('Invalid GeeksforGeeks URL');
  }

  // Practice problem endpoint
  if (url.includes('/problems/')) {
    const slugMatch = url.match(/\/problems\/([^/]+)/);
    const slug = slugMatch ? slugMatch[1] : '';
    if (!/^[a-z0-9-]+$/i.test(slug)) throw new Error('Invalid GFG problem slug');

    const apiUrl = `https://practiceapi.geeksforgeeks.org/api/vr/problems/${encodeURIComponent(slug)}/`;
    const res = await fetch(apiUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(7000)
    });
    if (!res.ok) throw new Error(`GFG Practice HTTP ${res.status}`);
    const data = await res.json();
    const p = data.results || data;
    const blocks = htmlToSafeBlocks(p.problem_question || '');

    if (p.expected_time_complexity) {
      blocks.push({ type: 'p', text: `Expected Time Complexity: ${p.expected_time_complexity}` });
    }
    if (p.expected_auxiliary_space) {
      blocks.push({ type: 'p', text: `Expected Auxiliary Space: ${p.expected_auxiliary_space}` });
    }
    if (p.constraints_display) {
      blocks.push({ type: 'p', text: `Constraints: ${stripMarkdownAndHtml(p.constraints_display, 240)}` });
    }

    const lang = item.language === 'java' ? 'java' : 'c';
    const starterCode = lang === 'java'
      ? `// Starter template for: ${p.problem_name || item.title}\nclass Solution {\n    // Write your solution method here\n}`
      : `// Starter template for: ${p.problem_name || item.title}\n#include <stdio.h>\n\nint main() {\n    // Read input and print output\n    return 0;\n}`;

    return {
      blocks: blocks.length ? blocks : [{ type: 'p', text: item.description }],
      starterCode,
      solutionCode: null,
      solutionNote: 'يمكنك حل التحدي في المنصة واختباره على حالات الاختبار في GeeksforGeeks.'
    };
  }

  // GFG Article page (Next.js SSR HTML without <article> wrapper)
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`GFG Article HTTP ${res.status}`);
  const rawHtml = await res.text();

  const cleanHtml = rawHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '');

  const articleMatch = cleanHtml.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  let articleSlice;
  if (articleMatch) {
    articleSlice = articleMatch[1];
  } else {
    const h1Idx = cleanHtml.indexOf('<h1');
    articleSlice = h1Idx >= 0 ? cleanHtml.slice(h1Idx, h1Idx + 50000) : cleanHtml.slice(0, 50000);
  }

  const preMatches = [...articleSlice.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/gi)];
  let solutionCode = null;
  for (const pm of preMatches) {
    const cleaned = decodeBasicEntities(pm[1].replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).trim();
    if (cleaned.length > 35 && /(#include|using\s+System|public\s+class|class\s+\w+|int\s+main|Console\.Write|System\.out|printf)/.test(cleaned)) {
      solutionCode = cleaned;
      break;
    }
  }

  const statementOnlyHtml = articleSlice.replace(/<pre[\s\S]*?<\/pre>/gi, '');
  const blocks = htmlToSafeBlocks(statementOnlyHtml)
    .filter((b) => (
      b.type !== 'code'
      && b.text.length > 18
      && !/Last Updated|Improve|Suggest|Comment|Practice Now|Share Your|Please Login/i.test(b.text)
      && !/^\s*#include|^\s*using\s+System;|^\s*public\s+class\s+/i.test(b.text)
    ))
    .slice(0, 8);

  return {
    blocks: blocks.length ? blocks : [{ type: 'p', text: item.description }],
    starterCode: null,
    solutionCode,
    solutionNote: solutionCode ? 'الكود المرجعي الكامل من مقال GeeksforGeeks' : null
  };
}

async function fetchCodewarsDetail(item) {
  const slug = String(item.id || '').replace(/^cw-/, '');
  if (!/^[a-z0-9-]{1,80}$/i.test(slug)) throw new Error('Invalid Codewars slug');

  const apiUrl = `https://www.codewars.com/api/v1/code-challenges/${encodeURIComponent(slug)}`;
  const res = await fetch(apiUrl, {
    headers: { 'User-Agent': 'C-Programming-Challenges-Platform/2.0' },
    signal: AbortSignal.timeout(7000)
  });
  if (!res.ok) throw new Error(`Codewars HTTP ${res.status}`);
  const kata = await res.json();

  const blocks = markdownToSafeBlocks(kata.description || '', item.languages || ['c', 'csharp', 'java']);
  const lang = item.language === 'csharp' ? 'csharp' : item.language === 'java' ? 'java' : 'c';
  const starterCode = lang === 'csharp'
    ? `// Codewars Kata: ${kata.name}\nusing System;\n\npublic class Kata\n{\n    // Implement the solution matching the Kata prompt above\n}`
    : lang === 'java'
      ? `// Codewars Kata: ${kata.name}\npublic class Kata {\n    // Implement the solution matching the Kata prompt above\n}`
      : `// Codewars Kata: ${kata.name}\n#include <stdio.h>\n\n// Implement the solution matching the Kata prompt above`;

  return {
    blocks: blocks.length ? blocks : [{ type: 'p', text: item.description }],
    starterCode,
    solutionCode: null,
    solutionNote: 'نص التحدي والأمثلة مجلوب مباشرة من Codewars؛ الحلول الرسمية تُعرض على Codewars بعد تسليم محاولتك.'
  };
}

function buildCodeforcesDetail(item) {
  return {
    blocks: [
      { type: 'heading', text: item.title },
      { type: 'p', text: `تصنيف المسألة: ${item.difficultyLabel} · عدد المبرمجين الذين حلوها: ${(item.solvedCount || 0).toLocaleString('en-US')}` },
      { type: 'p', text: `الوسوم: ${(item.tags || []).join(', ') || 'implementation'}` },
      { type: 'p', text: 'تفرض منصة Codeforces حماية Cloudflare على صفحات HTML، لذا يتم فتح نص المسألة والاختبارات التفاعلية مباشرة عبر زر الموقع الأصلي.' }
    ],
    starterCode: `#include <stdio.h>\n\nint main() {\n    // Solve: ${item.title}\n    return 0;\n}`,
    solutionCode: null,
    solutionNote: 'استخدم زر "فتح التحدي في Codeforces" لعرض الأمثلة وإرسال الحل.'
  };
}

export async function getChallengeDetailById(id, fallbackMeta = null) {
  const cleanId = String(id || '').trim();
  if (!cleanId) throw new Error('Missing challenge id');

  const cached = DETAIL_CACHE.get(cleanId);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  let item = fallbackMeta;
  if (!item) {
    const feed = await syncExternalSources({ force: false });
    item = (feed.items || []).find((it) => it.id === cleanId) || null;
  }

  // Support custom Codewars slugs passed as cw-<slug>
  if (!item && cleanId.startsWith('cw-')) {
    item = await fetchSingleCodewarsKata(cleanId.slice(3));
  }

  if (!item) {
    throw new Error('Challenge not found');
  }

  let detail;
  if (item.source === 'geeksforgeeks') {
    detail = await fetchGeeksforGeeksDetail(item);
  } else if (item.source === 'codewars') {
    detail = await fetchCodewarsDetail(item);
  } else if (item.source === 'codeforces') {
    detail = buildCodeforcesDetail(item);
  } else {
    detail = {
      blocks: [{ type: 'p', text: item.description }],
      starterCode: null,
      solutionCode: item.solution || null,
      solutionNote: null
    };
  }

  const result = {
    id: item.id,
    source: item.source,
    sourceLabel: item.sourceLabel,
    language: item.language || 'c',
    url: safeHttpsUrl(item.url),
    ...detail
  };

  DETAIL_CACHE.set(cleanId, {
    data: result,
    expiresAt: Date.now() + DETAIL_TTL_MS
  });

  return result;
}

