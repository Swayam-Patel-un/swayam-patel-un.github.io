// Builds public/og.png: the 1200×630 preview card shown when the site's link is
// shared (LinkedIn, Slack, WhatsApp, email…). Run it again after changing your
// name or headline in content/site.yaml:
//
//   npm run og
//
// It renders a small HTML page with Google Chrome (headless). Set CHROME=/path
// if Chrome isn't in the usual macOS location.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { load } from 'js-yaml';
import { chirpPath } from '../src/lib/waveform.js';

const root = resolve(import.meta.dirname, '..');
const site = load(readFileSync(join(root, 'content/site.yaml'), 'utf8'));
const fontUrl = (pkg, file) =>
  pathToFileURL(join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).href;
const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const eyebrow = site.meta.title.split('·').pop().trim();
const wave = chirpPath({ W: 1024, H: 90, N: 900, pad: 4 });

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  @font-face { font-family: Serif; font-weight: 200 900; src: url(${fontUrl('source-serif-4', 'source-serif-4-latin-opsz-normal.woff2')}) format('woff2'); }
  @font-face { font-family: Sans; font-weight: 200 900; src: url(${fontUrl('source-sans-3', 'source-sans-3-latin-wght-normal.woff2')}) format('woff2'); }
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative; font-family: Sans; color: #e6edf7;
    background:
      radial-gradient(900px 520px at 0% -10%, rgb(37 99 235 / 0.35), transparent 65%),
      radial-gradient(700px 420px at 100% 110%, rgb(251 146 60 / 0.16), transparent 60%),
      linear-gradient(160deg, #13254a 0%, #0b1324 55%, #070c18 100%);
  }
  .wrap { position: absolute; inset: 0; padding: 82px 88px; }
  .eyebrow { display: flex; align-items: center; gap: 16px; font-size: 22px; font-weight: 650;
    letter-spacing: 0.16em; text-transform: uppercase; color: #9aa8c2; }
  .eyebrow::before { content: ""; width: 40px; height: 3px; background: #fb923c; }
  h1 { margin: 30px 0 0; font-family: Serif; font-size: 104px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; }
  p { margin: 28px 0 0; max-width: 930px; font-size: 38px; line-height: 1.3; color: #c9d5e8; }
  svg { position: absolute; left: 88px; bottom: 64px; width: 1024px; height: 90px; }
</style></head>
<body>
  <div class="wrap">
    <div class="eyebrow">${escape(eyebrow)}</div>
    <h1>${escape(site.person.name)}</h1>
    <p>${escape(site.person.headline)}</p>
  </div>
  <svg viewBox="0 0 ${wave.W} ${wave.H}" preserveAspectRatio="none">
    <defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${wave.W}" y2="0">
      <stop offset="0" stop-color="#7cb3ff" stop-opacity="0.4"/>
      <stop offset="0.6" stop-color="#7cb3ff" stop-opacity="0.9"/>
      <stop offset="${wave.tMerge - 0.03}" stop-color="#fb923c"/>
      <stop offset="1" stop-color="#fb923c" stop-opacity="0.35"/>
    </linearGradient></defs>
    <path d="${wave.d}" fill="none" stroke="url(#g)" stroke-width="2.5" stroke-linejoin="round"/>
  </svg>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'og-card-'));
const page = join(dir, 'og.html');
writeFileSync(page, html);

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const out = join(root, 'public', 'og.png');
try {
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      `--user-data-dir=${join(dir, 'profile')}`,
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=3000',
      `--screenshot=${out}`,
      pathToFileURL(page).href,
    ],
    { stdio: 'ignore' },
  );
  console.log(`Wrote ${out}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
