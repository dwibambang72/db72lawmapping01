'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const MMDC_JS = path.join(ROOT, 'node_modules', '@mermaid-js', 'mermaid-cli', 'src', 'cli.js');
const MMDC_BIN = path.join(ROOT, 'node_modules', '.bin', process.platform === 'win32' ? 'mmdc.cmd' : 'mmdc');
const PUPPETEER_CONFIG_BASE = path.join(__dirname, '..', 'puppeteer-config.json');
const MERMAID_CONFIG = path.join(__dirname, '..', 'mermaid-config.json');

/**
 * Temukan browser yang bisa dipakai Puppeteer/mmdc.
 * Urutan: env PUPPETEER_EXECUTABLE_PATH -> Chrome/Edge sistem -> null (pakai
 * Chromium bawaan puppeteer, jalur normal di CI/Linux).
 * Validasi dilakukan dengan membaca magic bytes PE/ELF agar tidak salah pilih
 * binary yang tidak kompatibel (mis. ARM64 di mesin x64).
 */
function isExecutableFile(p) {
  try {
    return !!p && fs.existsSync(p) && fs.statSync(p).isFile();
  } catch (_) {
    return false;
  }
}

function readMagic(p) {
  try {
    const fd = fs.openSync(p, 'r');
    const buf = Buffer.alloc(4);
    fs.readSync(fd, buf, 0, 4, 0);
    fs.closeSync(fd);
    return buf;
  } catch (_) {
    return null;
  }
}

function isRunnableBinary(p) {
  if (!isExecutableFile(p)) return false;
  const magic = readMagic(p);
  if (!magic) return false;
  if (process.platform === 'win32') {
    return magic[0] === 0x4d && magic[1] === 0x5a; // 'MZ'
  }
  return magic[0] === 0x7f && magic[1] === 0x45 && magic[2] === 0x4c && magic[3] === 0x46; // ELF
}

function systemBrowserCandidates() {
  if (process.platform === 'win32') {
    const pf = process.env.ProgramFiles || 'C:\\Program Files';
    const pf86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
    const local = process.env.LOCALAPPDATA || '';
    return [
      path.join(pf, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(pf86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      local && path.join(local, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(pf, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(pf86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    ].filter(Boolean);
  }
  if (process.platform === 'darwin') {
    return [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    ];
  }
  return [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
  ];
}

function bundledBrowserCandidates() {
  const home = process.env.HOME || process.env.USERPROFILE || os.homedir();
  const roots = [
    path.join(home, '.cache', 'puppeteer'),
    process.env.PUPPETEER_CACHE_DIR,
    path.join(ROOT, 'node_modules', '.cache', 'puppeteer'),
  ].filter(Boolean);
  const names = process.platform === 'win32'
    ? ['chrome-headless-shell.exe', 'chrome.exe']
    : ['chrome-headless-shell', 'chrome'];
  const found = [];
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    const stack = [root];
    while (stack.length) {
      const dir = stack.pop();
      let entries;
      try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch (_) { continue; }
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) stack.push(full);
        else if (names.includes(e.name)) found.push(full);
      }
    }
  }
  return found;
}

function resolveExecutablePath() {
  const fromEnv = process.env.PUPPETEER_EXECUTABLE_PATH;
  if (isRunnableBinary(fromEnv)) return fromEnv;
  for (const candidate of systemBrowserCandidates()) {
    if (isRunnableBinary(candidate)) return candidate;
  }
  // Hanya di Windows Chrome bawaan headless-shell pernah gagal spawn (EFTYPE);
  // di Linux/macOS biarkan Puppeteer memilih sendiri (return null).
  if (process.platform === 'win32') {
    for (const candidate of bundledBrowserCandidates()) {
      if (isRunnableBinary(candidate)) return candidate;
    }
  }
  return null;
}

/**
 * Tulis puppeteer-config efektif ke file temp: config dasar (--no-sandbox
 * untuk CI/Linux) + executablePath terpilih bila ada. File temp dibuat di
 * folder scripts/ agar path relatif di dalamnya tetap aman.
 */
function buildPuppeteerConfig() {
  let base = {};
  try {
    base = JSON.parse(fs.readFileSync(PUPPETEER_CONFIG_BASE, 'utf8'));
  } catch (_) {
    base = {};
  }
  const args = Array.isArray(base.args) && base.args.length
    ? base.args
    : ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu'];
  const config = { ...base, args };
  const executablePath = resolveExecutablePath();
  if (executablePath) config.executablePath = executablePath;
  const effectivePath = path.join(
    path.dirname(PUPPETEER_CONFIG_BASE),
    `.puppeteer-config.generated.json`
  );
  fs.writeFileSync(effectivePath, JSON.stringify(config, null, 2));
  return { effectivePath, executablePath };
}

const PUPPETEER = buildPuppeteerConfig();

/** Jalankan mmdc (lewat node agar konsisten lintas OS, fallback ke .bin). */
function runMmdc(args) {
  return new Promise((resolve, reject) => {
    let cmd;
    let cmdArgs;
    if (fs.existsSync(MMDC_JS)) {
      cmd = process.execPath;
      cmdArgs = [MMDC_JS, ...args];
    } else if (fs.existsSync(MMDC_BIN)) {
      cmd = MMDC_BIN;
      cmdArgs = args;
    } else {
      reject(new Error(
        'mmdc tidak ditemukan. Jalankan `npm install` terlebih dahulu ' +
        '(`@mermaid-js/mermaid-cli` belum terpasang).'
      ));
      return;
    }
    const child = spawn(cmd, cmdArgs, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', (d) => { stderr += d.toString(); });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`mmdc gagal (exit ${code}):\n${stderr.trim()}`));
    });
  });
}

/**
 * Render satu blok Mermaid menjadi SVG + PNG resolusi tinggi.
 * @returns {Promise<{svg:string, png:Buffer}>}
 */
async function renderDiagram(code, label) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'lawmapping-'));
  const input = path.join(tmpDir, 'diagram.mmd');
  const svgOut = path.join(tmpDir, 'diagram.svg');
  const pngOut = path.join(tmpDir, 'diagram.png');
  try {
    fs.writeFileSync(input, code, 'utf8');
    const common = [
      '-i', input,
      '-p', PUPPETEER.effectivePath,
      '-c', MERMAID_CONFIG,
    ];
    // SVG vektor bersih
    await runMmdc([...common, '-o', svgOut]);
    // PNG skala 3x dengan latar putih bersih (#ffffff)
    await runMmdc([...common, '-o', pngOut, '-b', 'white', '-s', '3']);
    const svg = fs.readFileSync(svgOut, 'utf8');
    const png = fs.readFileSync(pngOut);
    if (!svg.includes('<svg')) {
      throw new Error(`Output render ${label} tidak valid (tidak ada elemen <svg>).`);
    }
    return { svg, png };
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

/**
 * Beri prefix unik pada semua id di dalam SVG dan referensi url(#..)/href="#.."
 * agar banyak diagram dalam satu halaman tidak saling bertabrakan.
 */
function prefixSvgIds(svg, prefix) {
  const safe = String(prefix).replace(/[^a-zA-Z0-9_-]/g, '-');
  const text = String(svg);
  const ids = [...text.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  let out = text
    .replace(/\bid="([^"]+)"/g, (m, id) => `id="${safe}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (m, id) => `url(#${safe}-${id})`)
    .replace(/href="#([^"]+)"/g, (m, href) => `href="#${safe}-${href}"`)
    .replace(/xlink:href="#([^"]+)"/g, (m, href) => `xlink:href="#${safe}-${href}"`);
  // Selector CSS di dalam <style> internal SVG (mis. `#my-svg .node {...}`)
  // harus ikut diberi prefix, selain warna hex (#fff, #ECECFF) yang tidak boleh disentuh.
  // Urutkan id dari terpanjang agar id pendek tidak memotong id yang lebih panjang.
  const sortedIds = [...new Set(ids)].sort((a, b) => b.length - a.length);
  out = out.replace(/(<style[^>]*>)([\s\S]*?)(<\/style>)/gi, (m, open, css, close) => {
    let c = css;
    for (const id of sortedIds) {
      const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      c = c.replace(new RegExp(`#${esc}(?![\\w-])`, 'g'), `#${safe}-${id}`);
    }
    return open + c + close;
  });
  return out;
}

module.exports = {
  renderDiagram,
  prefixSvgIds,
  runMmdc,
  resolveExecutablePath,
  puppeteerInfo: PUPPETEER,
};
