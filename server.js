import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  TRACKS,
  fetchSingleCodewarsKata,
  getChallengeDetailById,
  syncExternalSources
} from './src/services/sources.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use((req, res, next) => {
  const blockedPrefixes = ['/server.js', '/package.json', '/package-lock.json', '/vercel.json', '/api/index.js', '/src/', '/scripts/', '/.github/'];
  if (blockedPrefixes.some((p) => req.path === p || req.path.startsWith(p))) {
    return res.status(404).send('Not found');
  }
  next();
});

app.get('/api/challenges', async (req, res) => {
  try {
    const force = req.query.refresh === '1' || req.query.refresh === 'true';
    const sourceFilter = typeof req.query.source === 'string' ? req.query.source.trim().toLowerCase() : 'all';
    const languageFilter = typeof req.query.language === 'string' ? req.query.language.trim().toLowerCase() : 'all';
    const categoryFilter = typeof req.query.category === 'string' ? req.query.category.trim().toLowerCase() : 'all';
    const diffFilter = typeof req.query.difficulty === 'string' ? req.query.difficulty.trim().toLowerCase() : 'all';
    const searchQuery = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase().slice(0, 100) : '';

    const data = await syncExternalSources({ force });
    let items = data.items || [];

    if (sourceFilter && sourceFilter !== 'all') {
      items = items.filter((item) => item.source === sourceFilter);
    }
    if (languageFilter && languageFilter !== 'all') {
      items = items.filter((item) => {
        if (Array.isArray(item.languages)) return item.languages.includes(languageFilter);
        return item.language === languageFilter || item.language === 'multi';
      });
    }
    if (categoryFilter && categoryFilter !== 'all') {
      items = items.filter((item) => item.category === categoryFilter);
    }
    if (diffFilter && diffFilter !== 'all') {
      items = items.filter((item) => item.difficulty === diffFilter);
    }
    if (searchQuery) {
      items = items.filter((item) => {
        const hay = `${item.title} ${item.description} ${(item.tags || []).join(' ')} ${item.sourceLabel}`.toLowerCase();
        return hay.includes(searchQuery);
      });
    }

    res.json({
      items,
      total: items.length,
      tracks: TRACKS,
      sourcesStatus: data.sourcesStatus,
      lastUpdated: data.lastUpdated,
      fromCache: Boolean(data.fromCache)
    });
  } catch (err) {
    console.error('[/api/challenges]', err);
    res.status(500).json({ error: 'تعذر جلب التحديات من المصادر الخارجية' });
  }
});

app.get('/api/codewars/lookup', async (req, res) => {
  const rawSlug = typeof req.query.slug === 'string' ? req.query.slug.trim().toLowerCase() : '';
  if (!/^[a-z0-9-]{1,80}$/.test(rawSlug)) {
    return res.status(400).json({
      error: 'يرجى إدخال اسم Slug صالح من Codewars (أحرف إنجليزية وأرقام وشرطة فقط، مثل: multiply أو valid-braces).'
    });
  }

  try {
    const kata = await fetchSingleCodewarsKata(rawSlug);
    res.json({ item: kata });
  } catch (err) {
    res.status(404).json({
      error: 'لم يتم العثور على هذا التحدي في Codewars أو تعذر الاتصال بالخدمة.'
    });
  }
});

app.get('/api/challenge-detail', async (req, res) => {
  const rawId = typeof req.query.id === 'string' ? req.query.id.trim() : '';
  if (!/^[a-z0-9_.-]{2,120}$/i.test(rawId)) {
    return res.status(400).json({ error: 'معرف التحدي غير صالح.' });
  }

  try {
    const detail = await getChallengeDetailById(rawId);
    res.json({ detail });
  } catch (err) {
    console.warn('[/api/challenge-detail]', rawId, err.message);
    res.status(404).json({ error: 'تعذر جلب نص السؤال الأصلي لهذا التحدي.' });
  }
});

app.get('/sitemap.xml', (req, res) => {
  const rawHost = String(req.get('x-forwarded-host') || req.get('host') || 'localhost:3000').replace(/[^a-z0-9.:-]/gi, '');
  const proto = req.get('x-forwarded-proto') === 'https' || req.secure ? 'https' : 'http';
  const base = `${proto}://${rawHost}`;
  const urls = [
    `${base}/`,
    ...Array.from({ length: 8 }, (_, i) => `${base}/section${i + 1}.html`),
    ...TRACKS.filter((t) => t.language !== 'c').map((t) => `${base}/track.html?track=${encodeURIComponent(t.key)}`)
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc><changefreq>daily</changefreq></url>`)
    .join('\n')}\n</urlset>`;
  res.type('application/xml').send(xml);
});

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

if (!process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

export default app;
