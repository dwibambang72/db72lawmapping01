'use strict';

const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

/** Slug URL-safe: huruf kecil, hanya [a-z0-9-], tanpa spasi/diacritic. */
function slugify(text) {
  const slug = String(text || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
  return slug || 'diagram';
}

function firstHeading(markdown) {
  const match = String(markdown).match(/^#{1,6}\s+(.+?)\s*#*\s*$/m);
  if (!match) return null;
  return match[1].replace(/[*_`[\]()]/g, '').trim() || null;
}

function humanizeFilename(filename) {
  return path
    .basename(filename, path.extname(filename))
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Ekstrak blok ```mermaid dari markdown, sekaligus memisahkan teks
 * penjelasan di luar blok dalam urutan aslinya.
 * segments: [{ type:'text', markdown } | { type:'diagram', index, code }]
 */
function parseMarkdownFile(markdown) {
  const fenceRe = /^```mermaid[^\n]*\n([\s\S]*?)^```\s*$/gim;
  const segments = [];
  let last = 0;
  let m;
  let diagramIndex = 0;
  while ((m = fenceRe.exec(markdown)) !== null) {
    const before = markdown.slice(last, m.index);
    if (before.trim()) segments.push({ type: 'text', markdown: before });
    segments.push({ type: 'diagram', index: diagramIndex, code: m[1].trim() });
    diagramIndex += 1;
    last = m.index + m[0].length;
  }
  const tail = markdown.slice(last);
  if (tail.trim()) segments.push({ type: 'text', markdown: tail });
  return segments;
}

const renderer = new marked.Renderer();
renderer.link = function ({ href, title, text }) {
  const safeHref = String(href || '').replace(/"/g, '&quot;');
  const safeTitle = title ? ` title="${String(title).replace(/"/g, '&quot;')}"` : '';
  const external = /^https?:\/\//i.test(safeHref) ? ' target="_blank" rel="noopener"' : '';
  return `<a href="${safeHref}"${safeTitle}${external}>${text}</a>`;
};

/** Markdown -> HTML bersih untuk ditampilkan di bawah diagram. */
function renderMarkdown(text) {
  return marked.parse(String(text || ''), { renderer, breaks: false, gfm: true });
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Daftar rekursif file .md/.mmd di dalam folder src (aman untuk nama berspasi). */
function listSourceFiles(srcDir) {
  const results = [];
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name, 'id'));
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && /\.(md|mmd)$/i.test(entry.name)) results.push(full);
    }
  }
  if (fs.existsSync(srcDir)) walk(srcDir);
  return results;
}

/** Baca satu file sumber -> { title, slug, ext, segments, diagrams }. */
function readSourceFile(filePath, srcDir) {
  const raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n?/g, '\n');
  const ext = path.extname(filePath).toLowerCase();

  let segments;
  if (ext === '.mmd') {
    segments = [{ type: 'diagram', index: 0, code: raw.trim() }];
  } else {
    segments = parseMarkdownFile(raw);
  }

  const diagrams = segments
    .filter((s) => s.type === 'diagram')
    .map((s) => ({ index: s.index, code: s.code }));

  const relPath = path.relative(srcDir, filePath);
  const title =
    (ext === '.md' ? firstHeading(raw) : null) ||
    humanizeFilename(filePath);

  return {
    filePath,
    relPath,
    ext,
    title,
    slug: slugify(path.basename(filePath, path.extname(filePath))),
    segments,
    diagrams,
  };
}

module.exports = {
  slugify,
  firstHeading,
  humanizeFilename,
  parseMarkdownFile,
  renderMarkdown,
  escapeHtml,
  listSourceFiles,
  readSourceFile,
};
