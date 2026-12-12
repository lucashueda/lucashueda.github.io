#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUTPUT_FILE = path.join(ROOT, '_data', 'publications.yml');

const SHORT_ABSTRACT_LIMIT = 240;

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJsonWithRetry(url, headers = {}, retries = 4) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers });
    if (res.ok) {
      return res.json();
    }
    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      const waitMs = 1500 * Math.pow(2, attempt);
      console.warn(`[sync] HTTP ${res.status} for ${url} — retrying in ${waitMs}ms...`);
      await sleep(waitMs);
      continue;
    }
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} fetching ${url}: ${body.slice(0, 200)}`);
  }
}

function extractYamlScalar(raw, key) {
  const match = raw.match(new RegExp(`^\\s*${key}\\s*:\\s*(.+?)\\s*$`, 'm'));
  if (!match) return '';
  return match[1].replace(/^['"]|['"]$/g, '').trim();
}

async function loadSiteConfig() {
  for (const name of ['_config.yaml', '_config.yml']) {
    const full = path.join(ROOT, name);
    try {
      const raw = await fs.readFile(full, 'utf-8');
      return {
        scholar: extractYamlScalar(raw, 'scholar'),
        semantic_scholar_id: extractYamlScalar(raw, 'semantic_scholar_id'),
      };
    } catch {
      // try next
    }
  }
  return {};
}

function normalizeTitle(title) {
  return String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function cleanText(text) {
  if (!text) return '';
  return String(text)
    .replace(/\\(?:textit|textbf|emph|textrm|texttt)\{([^}]*)\}/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeShortAbstract(abstractText, maxLen = SHORT_ABSTRACT_LIMIT) {
  const cleaned = cleanText(abstractText);
  if (!cleaned) return '';
  if (cleaned.length <= maxLen) return cleaned;

  const slice = cleaned.slice(0, maxLen);
  const sentenceEnd = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('? '), slice.lastIndexOf('! '));
  if (sentenceEnd > maxLen * 0.6) {
    return slice.slice(0, sentenceEnd + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(' ');
  return `${(lastSpace > 0 ? slice.slice(0, lastSpace) : slice).replace(/[,;:\-]+$/, '').trim()}…`;
}

function formatDateLabel(publicationDate, year) {
  if (publicationDate && /^\d{4}-\d{2}-\d{2}$/.test(publicationDate)) {
    const d = new Date(`${publicationDate}T12:00:00Z`);
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
    }
  }
  return year ? String(year) : '';
}

function resolveLinks(paper) {
  const ext = paper.externalIds || {};
  const doi = ext.DOI ? `https://doi.org/${ext.DOI}` : '';
  const arxiv = ext.ArXiv ? `https://arxiv.org/abs/${ext.ArXiv}` : '';
  const pdf = paper.openAccessPdf?.url || (ext.ArXiv ? `https://arxiv.org/pdf/${ext.ArXiv}.pdf` : '');
  const primary = doi || arxiv || pdf || paper.url || '';

  return {
    url: primary,
    doi_url: doi || undefined,
    arxiv_url: arxiv || undefined,
    pdf_url: pdf && pdf !== primary ? pdf : undefined,
    scholar_url: paper.url || undefined,
  };
}

function cleanVenue(venue, ext = {}) {
  const v = cleanText(venue);
  if (v && v.toLowerCase() !== 'arxiv.org') return v;
  if (ext.ArXiv) return `arXiv:${ext.ArXiv}`;
  return v || 'Preprint';
}

async function fetchFromSemanticScholar(authorId) {
  const fields = [
    'title',
    'authors',
    'venue',
    'year',
    'publicationDate',
    'abstract',
    'url',
    'openAccessPdf',
    'externalIds',
    'citationCount',
  ].join(',');

  const headers = {
    Accept: 'application/json',
    'User-Agent': 'lucas-ueda-publications-sync/1.0',
  };
  if (process.env.SEMANTIC_SCHOLAR_API_KEY) {
    headers['x-api-key'] = process.env.SEMANTIC_SCHOLAR_API_KEY;
  }

  const url = `https://api.semanticscholar.org/graph/v1/author/${encodeURIComponent(authorId)}/papers?fields=${fields}&limit=100`;
  const data = await fetchJsonWithRetry(url, headers);
  const papers = data.data || [];

  return papers
    .filter((p) => p && p.title)
    .map((p) => {
      const abstract = cleanText(p.abstract);
      const shortAbstract = makeShortAbstract(abstract);
      const links = resolveLinks(p);
      const year = p.year || (p.publicationDate ? Number(p.publicationDate.slice(0, 4)) : null);
      const sortDate = p.publicationDate || (year ? `${year}-01-01` : '1900-01-01');

      return {
        title: cleanText(p.title),
        authors: (p.authors || []).map((a) => cleanText(a.name)).filter(Boolean),
        venue: cleanVenue(p.venue, p.externalIds),
        year,
        date: sortDate,
        date_label: formatDateLabel(p.publicationDate, year),
        abstract,
        short_abstract: shortAbstract,
        has_more_abstract: Boolean(abstract && shortAbstract && abstract.length > shortAbstract.length),
        citations: typeof p.citationCount === 'number' ? p.citationCount : 0,
        ...links,
        source: 'semantic_scholar',
      };
    });
}

async function fetchFromSerpApiGoogleScholar(scholarParam) {
  const apiKey = process.env.SERPAPI_KEY;
  if (!apiKey || !scholarParam) return [];

  const authorId = String(scholarParam).split('&')[0].trim();
  if (!authorId) return [];

  const url = `https://serpapi.com/search.json?engine=google_scholar_author&author_id=${encodeURIComponent(authorId)}&sort=pubdate&num=100&api_key=${encodeURIComponent(apiKey)}`;
  const data = await fetchJsonWithRetry(url);
  const articles = data.articles || [];

  return articles
    .filter((a) => a && a.title)
    .map((a) => {
      const year = a.year ? Number(a.year) : null;
      return {
        title: cleanText(a.title),
        authors: String(a.authors || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        venue: cleanText(a.publication) || 'Google Scholar',
        year,
        date: year ? `${year}-01-01` : '1900-01-01',
        date_label: year ? String(year) : '',
        abstract: '',
        short_abstract: '',
        has_more_abstract: false,
        citations: Number(a.cited_by?.value || 0),
        url: a.link || '',
        source: 'google_scholar',
      };
    });
}

function deduplicatePublications(items) {
  const byKey = new Map();

  for (const item of items) {
    const key = normalizeTitle(item.title);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, item);
      continue;
    }

    const itemIsPreprint = /^arxiv/i.test(item.venue) || /^biorxiv/i.test(item.venue);
    const existingIsPreprint = /^arxiv/i.test(existing.venue) || /^biorxiv/i.test(existing.venue);

    const merged = {
      ...existing,
      ...(existingIsPreprint && !itemIsPreprint ? item : {}),
      abstract: item.abstract.length > existing.abstract.length ? item.abstract : existing.abstract,
      short_abstract:
        item.abstract.length > existing.abstract.length ? item.short_abstract : existing.short_abstract,
      has_more_abstract:
        item.abstract.length > existing.abstract.length
          ? item.has_more_abstract
          : existing.has_more_abstract,
      doi_url: existing.doi_url || item.doi_url,
      arxiv_url: existing.arxiv_url || item.arxiv_url,
      pdf_url: existing.pdf_url || item.pdf_url,
      citations: Math.max(existing.citations || 0, item.citations || 0),
    };

    if (!merged.url) {
      merged.url = merged.doi_url || merged.arxiv_url || merged.pdf_url || item.url || '';
    }
    byKey.set(key, merged);
  }

  return Array.from(byKey.values());
}

function stripUndefined(obj) {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && v !== ''));
}

function serializeYaml(items) {
  return items
    .map((item) =>
      Object.entries(item)
        .map(([key, val], idx) => {
          const prefix = idx === 0 ? '- ' : '  ';
          if (Array.isArray(val)) {
            const listLines = val.map((el) => `    - ${JSON.stringify(String(el))}`).join('\n');
            return `${prefix}${key}:\n${listLines}`;
          }
          if (typeof val === 'number' || typeof val === 'boolean') {
            return `${prefix}${key}: ${val}`;
          }
          return `${prefix}${key}: ${JSON.stringify(String(val))}`;
        })
        .join('\n')
    )
    .join('\n');
}

async function main() {
  const config = await loadSiteConfig();
  const s2Id = process.env.SEMANTIC_SCHOLAR_ID || config.semantic_scholar_id;
  const scholarParam = process.env.GOOGLE_SCHOLAR_ID || config.scholar;

  const collected = [];

  if (s2Id) {
    console.log(`[sync] Fetching publications from Semantic Scholar (author ${s2Id})...`);
    const s2Papers = await fetchFromSemanticScholar(s2Id);
    console.log(`[sync] Found ${s2Papers.length} entries on Semantic Scholar.`);
    collected.push(...s2Papers);
  }

  if (process.env.SERPAPI_KEY && scholarParam) {
    console.log('[sync] Fetching publications from Google Scholar via SerpAPI...');
    const gsPapers = await fetchFromSerpApiGoogleScholar(scholarParam);
    console.log(`[sync] Found ${gsPapers.length} entries on Google Scholar.`);
    collected.push(...gsPapers);
  }

  if (collected.length === 0) {
    throw new Error('No publications retrieved. Check semantic_scholar_id in _config.yaml.');
  }

  const deduped = deduplicatePublications(collected);

  deduped.sort((a, b) => {
    const dateCmp = String(b.date || '').localeCompare(String(a.date || ''));
    if (dateCmp !== 0) return dateCmp;
    const yearCmp = (b.year || 0) - (a.year || 0);
    if (yearCmp !== 0) return yearCmp;
    return (b.citations || 0) - (a.citations || 0);
  });

  const cleanList = deduped.map((item) =>
    stripUndefined({
      title: item.title,
      authors: item.authors,
      venue: item.venue,
      year: item.year,
      date: item.date,
      date_label: item.date_label,
      short_abstract: item.short_abstract,
      abstract: item.abstract,
      has_more_abstract: item.has_more_abstract || undefined,
      citations: item.citations,
      url: item.url,
      pdf_url: item.pdf_url,
      arxiv_url: item.arxiv_url,
      doi_url: item.doi_url,
    })
  );

  const header = [
    '# Auto-generated by script/sync-publications.mjs',
    `# Last synced: ${new Date().toISOString().slice(0, 10)}`,
    '# Sorted chronologically (most recent first).',
    '',
  ].join('\n');

  const yamlOut = `${header}${serializeYaml(cleanList)}\n`;

  await fs.mkdir(path.dirname(OUTPUT_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_FILE, yamlOut, 'utf-8');
  console.log(`[sync] Wrote ${cleanList.length} publications to _data/publications.yml`);
}

main().catch((err) => {
  console.error('[sync] Failed:', err.message);
  process.exit(1);
});