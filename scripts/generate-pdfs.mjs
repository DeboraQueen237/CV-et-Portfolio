import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const PUBLIC_CV = path.join(ROOT, 'public', 'cv');
const DIST_CV = path.join(DIST, 'cv');
const PROFILE_DIR = path.join(ROOT, '.tmp-pdf-profile');

fs.mkdirSync(PUBLIC_CV, { recursive: true });
fs.mkdirSync(DIST_CV, { recursive: true });
fs.mkdirSync(PROFILE_DIR, { recursive: true });

const BROWSER_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];
const BROWSER = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
if (!BROWSER) {
  throw new Error('No Chromium browser found for PDF generation.');
}

function printHtmlToPdf(htmlFile, outPdfName) {
  const url = pathToFileURL(htmlFile).href;
  const pubOut = path.join(PUBLIC_CV, outPdfName);
  const distOut = path.join(DIST_CV, outPdfName);

  execFileSync(
    BROWSER,
    [
      '--headless=new',
      `--user-data-dir=${PROFILE_DIR}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pubOut}`,
      url,
    ],
    { stdio: 'pipe' }
  );

  fs.copyFileSync(pubOut, distOut);
  const sizeKb = (fs.statSync(pubOut).size / 1024).toFixed(1);
  console.log(`Generated PDF: public/cv/${outPdfName} (${sizeKb} KB)`);
}

printHtmlToPdf(
  path.join(DIST, 'cv.html'),
  'CV-Akwa-Tchio-Debora-Princesse-FR.pdf'
);
printHtmlToPdf(
  path.join(DIST, 'en', 'cv.html'),
  'CV-Akwa-Tchio-Debora-Princesse-EN.pdf'
);

fs.rmSync(PROFILE_DIR, { recursive: true, force: true });
console.log('Both FR and EN A4 PDFs generated successfully!');
