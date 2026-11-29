import fs from 'node:fs';
import path from 'node:path';
import { renderPortfolioPage } from '../src/templates/portfolioTemplate.mjs';
import { renderCvPage } from '../src/templates/cvTemplate.mjs';
import {
  buildSitemapXml,
  buildRobotsTxt,
  buildLlmsTxt,
} from '../src/templates/seoSchema.mjs';
import { SITE_CONFIG } from '../src/data/portfolioData.mjs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const PUBLIC_DIR = path.join(ROOT, 'public');

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Clean & recreate dist
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'en'), { recursive: true });

// Copy static assets from public/
copyDirRecursive(PUBLIC_DIR, DIST);

// Copy CSS & Client JS
fs.copyFileSync(
  path.join(ROOT, 'src', 'styles', 'portfolio.css'),
  path.join(DIST, 'assets', 'portfolio.css')
);
fs.copyFileSync(
  path.join(ROOT, 'src', 'styles', 'cv.css'),
  path.join(DIST, 'assets', 'cv.css')
);
fs.copyFileSync(
  path.join(ROOT, 'src', 'client', 'app.js'),
  path.join(DIST, 'assets', 'app.js')
);

// Render HTML pages (FR + EN Portfolio & CV)
fs.writeFileSync(path.join(DIST, 'index.html'), renderPortfolioPage('fr'), 'utf8');
fs.writeFileSync(path.join(DIST, 'en', 'index.html'), renderPortfolioPage('en'), 'utf8');
fs.writeFileSync(path.join(DIST, 'cv.html'), renderCvPage('fr'), 'utf8');
fs.writeFileSync(path.join(DIST, 'en', 'cv.html'), renderCvPage('en'), 'utf8');

// 404 Page
const notFoundHtml = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Page introuvable (404) — Akwa Tchio Débora Princesse</title>
  <meta name="robots" content="noindex" />
  <style>
    body { margin:0; min-height:100vh; display:grid; place-items:center; background:#070b14; color:#f8fafc; font-family:'Segoe UI',system-ui,sans-serif; text-align:center; padding:24px; }
    .box { max-width:520px; background:#0f172a; border:1px solid rgba(148,163,184,0.2); border-radius:24px; padding:40px 32px; }
    h1 { font-size:3rem; margin:0 0 8px; color:#3b82f6; }
    p { color:#cbd5e1; line-height:1.6; }
    .btns { display:flex; flex-wrap:wrap; justify-content:center; gap:12px; margin-top:24px; }
    a { padding:12px 20px; border-radius:999px; text-decoration:none; font-weight:700; background:#2563eb; color:#fff; }
    a.alt { background:#1e293b; border:1px solid rgba(148,163,184,0.25); }
  </style>
</head>
<body>
  <div class="box">
    <h1>404</h1>
    <h2>Page introuvable / Page Not Found</h2>
    <p>La page demandée n'existe pas ou a été déplacée. Retrouvez le Portfolio et le CV de <strong>Akwa Tchio Débora Princesse</strong> ci-dessous :</p>
    <div class="btns">
      <a href="${SITE_CONFIG.siteUrl}/">Portfolio (FR)</a>
      <a href="${SITE_CONFIG.siteUrl}/en/" class="alt">Portfolio (EN)</a>
      <a href="${SITE_CONFIG.siteUrl}/cv.html" class="alt">Voir le CV</a>
    </div>
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(DIST, '404.html'), notFoundHtml, 'utf8');

// SEO & GEO artifacts
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), buildSitemapXml(), 'utf8');
fs.writeFileSync(path.join(DIST, 'robots.txt'), buildRobotsTxt(), 'utf8');
const llmsContent = buildLlmsTxt();
fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsContent, 'utf8');
fs.writeFileSync(path.join(DIST, 'llms-full.txt'), llmsContent, 'utf8');

// Web App Manifest
const manifest = {
  name: 'Akwa Tchio Débora Princesse — Portfolio & CV',
  short_name: 'Débora Akwa',
  description:
    'Portfolio officiel et CV de Akwa Tchio Débora Princesse — Développeuse Web Full-Stack & Solutions IA (Yaoundé, Cameroun).',
  start_url: './index.html',
  display: 'standalone',
  background_color: '#070b14',
  theme_color: '#2563eb',
  icons: [
    {
      src: './favicon.svg',
      sizes: 'any',
      type: 'image/svg+xml',
    },
  ],
};
fs.writeFileSync(
  path.join(DIST, 'site.webmanifest'),
  JSON.stringify(manifest, null, 2),
  'utf8'
);

// Prevent GitHub Pages Jekyll interference
fs.writeFileSync(path.join(DIST, '.nojekyll'), '', 'utf8');

console.log('Build completed successfully -> dist/');
