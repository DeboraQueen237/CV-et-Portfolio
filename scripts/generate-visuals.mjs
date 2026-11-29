import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const OUT_PROJECTS = path.join(ROOT, 'public', 'images', 'projects');
const OUT_IMAGES = path.join(ROOT, 'public', 'images');
const TMP_DIR = path.join(ROOT, '.tmp-renders');

fs.mkdirSync(OUT_PROJECTS, { recursive: true });
fs.mkdirSync(OUT_IMAGES, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const BROWSER_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

const BROWSER = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
if (!BROWSER) {
  throw new Error('No Chromium browser found for rendering visuals.');
}

function renderHtmlToPng(name, html, width, height, outPath) {
  const htmlPath = path.join(TMP_DIR, `${name}.html`);
  const profileDir = path.join(TMP_DIR, 'chrome-profile');
  fs.mkdirSync(profileDir, { recursive: true });
  fs.writeFileSync(htmlPath, html, 'utf8');
  const url = pathToFileURL(htmlPath).href;
  execFileSync(
    BROWSER,
    [
      '--headless=new',
      `--user-data-dir=${profileDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      `--screenshot=${outPath}`,
      url,
    ],
    { stdio: 'pipe' }
  );
  console.log(`Rendered: ${path.relative(ROOT, outPath)}`);
}

const baseStyles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 750px;
    overflow: hidden;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Inter, Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.02em;
  }
  .window-dots {
    display: flex;
    gap: 7px;
    align-items: center;
  }
  .window-dots span {
    width: 11px;
    height: 11px;
    border-radius: 50%;
  }
`;

const projects = [
  {
    slug: 'weddingos',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: radial-gradient(circle at 15% 15%, #312e81 0%, #0f172a 55%, #090d16 100%);
        color: #f8fafc;
        padding: 36px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .shell {
        background: rgba(15, 23, 42, 0.86);
        border: 1px solid rgba(245, 158, 11, 0.28);
        border-radius: 22px;
        height: 100%;
        display: flex;
        flex-direction: column;
        box-shadow: 0 30px 70px rgba(0,0,0,0.55);
        overflow: hidden;
      }
      .topbar {
        height: 54px;
        padding: 0 24px;
        border-bottom: 1px solid rgba(148,163,184,0.14);
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: rgba(2,6,23,0.5);
      }
      .main {
        flex: 1;
        display: grid;
        grid-template-columns: 220px 1fr 310px;
      }
      .sidebar {
        padding: 22px 18px;
        border-right: 1px solid rgba(148,163,184,0.12);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .nav-item {
        padding: 11px 14px;
        border-radius: 10px;
        font-size: 13px;
        color: #cbd5e1;
        display: flex;
        justify-content: space-between;
      }
      .nav-item.active {
        background: linear-gradient(90deg, rgba(245,158,11,0.22), rgba(245,158,11,0.05));
        color: #fbbf24;
        border: 1px solid rgba(245,158,11,0.35);
        font-weight: 600;
      }
      .center { padding: 24px; display: flex; flex-direction: column; gap: 18px; }
      .kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .kpi {
        background: rgba(30,41,59,0.65);
        border: 1px solid rgba(148,163,184,0.14);
        border-radius: 14px;
        padding: 16px;
      }
      .kpi .val { font-size: 28px; font-weight: 800; margin-top: 6px; color: #fff; }
      .kpi .lbl { font-size: 12px; color: #94a3b8; }
      .table-card {
        background: rgba(30,41,59,0.5);
        border: 1px solid rgba(148,163,184,0.14);
        border-radius: 16px;
        padding: 18px;
        flex: 1;
      }
      .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 11px 0;
        border-bottom: 1px solid rgba(148,163,184,0.1);
        font-size: 13px;
      }
      .preview {
        padding: 22px;
        border-left: 1px solid rgba(148,163,184,0.12);
        background: linear-gradient(180deg, rgba(30,27,75,0.45), rgba(15,23,42,0.8));
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .invite-card {
        background: linear-gradient(155deg, #fffbeb, #fef3c7);
        color: #1e293b;
        border-radius: 18px;
        padding: 22px 18px;
        text-align: center;
        border: 2px solid #f59e0b;
        box-shadow: 0 18px 36px rgba(0,0,0,0.35);
      }
    </style></head><body>
      <div class="shell">
        <div class="topbar">
          <div style="display:flex;align-items:center;gap:14px;">
            <div class="window-dots"><span style="background:#ef4444"></span><span style="background:#f59e0b"></span><span style="background:#10b981"></span></div>
            <strong style="font-size:16px;letter-spacing:0.02em;color:#fbbf24;">WeddingOS • SaaS Suite</strong>
            <span class="pill" style="background:rgba(16,185,129,0.15);color:#34d399;">BullMQ Workers Active</span>
          </div>
          <div style="display:flex;gap:8px;">
            <span class="pill" style="background:rgba(59,130,246,0.18);color:#93c5fd;">NestJS + Next.js</span>
            <span class="pill" style="background:rgba(245,158,11,0.18);color:#fcd34d;">Prisma RLS • 2FA</span>
          </div>
        </div>
        <div class="main">
          <div class="sidebar">
            <div style="font-size:11px;text-transform:uppercase;color:#64748b;letter-spacing:0.08em;margin-bottom:4px;">Espace Organisateur</div>
            <div class="nav-item active"><span>Vue d'ensemble</span><span>●</span></div>
            <div class="nav-item"><span>Invités & RSVP</span><span>248</span></div>
            <div class="nav-item"><span>Plan de Tables</span><span>24</span></div>
            <div class="nav-item"><span>Campagnes WhatsApp</span><span>98%</span></div>
            <div class="nav-item"><span>Theme Engine CSS</span><span>Live</span></div>
            <div class="nav-item"><span>Sécurité 2FA & Rôles</span><span>OK</span></div>
            <div style="margin-top:auto;padding:14px;border-radius:12px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.25);">
              <div style="font-size:12px;color:#fcd34d;font-weight:700;">Mariage Royal Yaoundé</div>
              <div style="font-size:11px;color:#94a3b8;margin-top:4px;">Synchronisation multi-sites temps réel</div>
            </div>
          </div>
          <div class="center">
            <div>
              <div style="font-size:21px;font-weight:800;">Pilotage Événementiel & Invitations</div>
              <div style="font-size:13px;color:#94a3b8;margin-top:2px;">Architecture Monorepo Multi-Tenant • Files asynchrones WhatsApp & Email</div>
            </div>
            <div class="kpis">
              <div class="kpi"><div class="lbl">Confirmations RSVP</div><div class="val" style="color:#fbbf24;">248 / 260</div><div style="font-size:11px;color:#34d399;margin-top:4px;">+34 aujourd'hui</div></div>
              <div class="kpi"><div class="lbl">Invitations QR livrées</div><div class="val">99.2%</div><div style="font-size:11px;color:#93c5fd;margin-top:4px;">WhatsApp + SMTP</div></div>
              <div class="kpi"><div class="lbl">Temps de réponse API</div><div class="val" style="color:#34d399;">42 ms</div><div style="font-size:11px;color:#94a3b8;margin-top:4px;">PostgreSQL RLS</div></div>
            </div>
            <div class="table-card">
              <div style="display:flex;justify-content:space-between;margin-bottom:10px;">
                <strong style="font-size:14px;">Flux d'invitations & Check-in QR en direct</strong>
                <span style="font-size:12px;color:#fbbf24;">Queue Worker #01</span>
              </div>
              <div class="row"><span>Famille Mvondo (Table Privilège #01)</span><span class="pill" style="background:rgba(16,185,129,0.16);color:#34d399;">Confirmé • Pass QR envoyé</span></div>
              <div class="row"><span>Dr. & Mme Kamga (Table Or #03)</span><span class="pill" style="background:rgba(16,185,129,0.16);color:#34d399;">Confirmé • WhatsApp lu</span></div>
              <div class="row"><span>Délégation Entreprise Partenaire (6 pers.)</span><span class="pill" style="background:rgba(59,130,246,0.18);color:#93c5fd;">Rappel J-7 programmé</span></div>
              <div class="row" style="border:none;"><span>Cortège & Prestataires Traiteur</span><span class="pill" style="background:rgba(245,158,11,0.18);color:#fcd34d;">Planning synchronisé</span></div>
            </div>
          </div>
          <div class="preview">
            <div style="font-size:12px;font-weight:700;color:#cbd5e1;text-transform:uppercase;letter-spacing:0.07em;">Aperçu Site Invité Dynamique</div>
            <div class="invite-card">
              <div style="font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#b45309;font-weight:700;">Save The Date</div>
              <div style="font-size:24px;font-weight:800;margin:8px 0;color:#78350f;font-family:Georgia,serif;">Clarisse & Junior</div>
              <div style="font-size:12px;color:#475569;margin-bottom:14px;">Samedi 14 Décembre • Palais des Congrès</div>
              <div style="background:#fff;padding:12px;border-radius:12px;border:1px dashed #d97706;margin-bottom:12px;">
                <div style="font-size:11px;font-weight:700;color:#0f172a;">PASS INVITÉ #VIP-084</div>
                <div style="font-size:10px;color:#64748b;margin-top:2px;">Validation QR sans contact</div>
              </div>
              <div style="background:#b45309;color:#fff;padding:9px;border-radius:9px;font-size:12px;font-weight:700;">Confirmer ma présence</div>
            </div>
            <div style="background:rgba(2,6,23,0.55);padding:14px;border-radius:12px;border:1px solid rgba(148,163,184,0.14);font-size:12px;color:#94a3b8;">
              <div style="color:#f8fafc;font-weight:600;margin-bottom:6px;">Theme Engine JSON → CSS</div>
              Palette Royale Or, Typographie Serif & sous-domaine personnalisé générés instantanément.
            </div>
          </div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'dermia',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: radial-gradient(circle at 80% 15%, #065f46 0%, #0f172a 58%, #020617 100%);
        color: #f8fafc;
        padding: 36px;
        display: grid;
        grid-template-columns: 330px 1fr;
        gap: 28px;
      }
      .phone {
        background: #0b1120;
        border: 3px solid #334155;
        border-radius: 38px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        box-shadow: 0 25px 60px rgba(0,0,0,0.6);
      }
      .notch { width: 96px; height: 18px; background: #1e293b; border-radius: 99px; margin: 0 auto 4px; }
      .scan-box {
        background: linear-gradient(135deg, #064e3b, #0f766e);
        border-radius: 20px;
        padding: 18px;
        border: 1px solid rgba(52,211,153,0.4);
      }
      .bar { height: 8px; background: rgba(255,255,255,0.12); border-radius: 99px; overflow: hidden; margin-top: 6px; }
      .bar > div { height: 100%; border-radius: 99px; }
      .dash {
        background: rgba(15,23,42,0.88);
        border: 1px solid rgba(16,185,129,0.28);
        border-radius: 24px;
        padding: 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 25px 60px rgba(0,0,0,0.5);
      }
      .chart-bars {
        display: flex;
        align-items: flex-end;
        gap: 14px;
        height: 175px;
        padding: 18px 12px 6px;
        background: rgba(2,6,23,0.5);
        border-radius: 16px;
        border: 1px solid rgba(148,163,184,0.12);
      }
      .col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .col .b { width: 100%; border-radius: 8px 8px 3px 3px; background: linear-gradient(180deg, #34d399, #059669); }
    </style></head><body>
      <div class="phone">
        <div class="notch"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="color:#34d399;font-size:15px;">DermIA Mobile</strong>
          <span class="pill" style="background:rgba(16,185,129,0.2);color:#6ee7b7;font-size:11px;">100% Offline ONNX</span>
        </div>
        <div class="scan-box">
          <div style="font-size:11px;text-transform:uppercase;color:#a7f3d0;letter-spacing:0.08em;">Analyse Dermatologique IA</div>
          <div style="font-size:19px;font-weight:800;margin-top:6px;">Triage Prioritaire #DM-412</div>
          <div style="font-size:12px;color:#d1fae5;margin-top:4px;">Inférence locale : 180 ms sur smartphone</div>
        </div>
        <div style="background:rgba(30,41,59,0.7);padding:15px;border-radius:16px;border:1px solid rgba(148,163,184,0.15);">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;"><span>Mycose cutanée superficielle</span><span style="color:#34d399;">94.6%</span></div>
          <div class="bar"><div style="width:94.6%;background:#10b981;"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-top:12px;color:#cbd5e1;"><span>Dermatite eczématiforme</span><span>4.1%</span></div>
          <div class="bar"><div style="width:14%;background:#38bdf8;"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-top:12px;color:#cbd5e1;"><span>Ulcère tropical (vigilance)</span><span>1.3%</span></div>
          <div class="bar"><div style="width:6%;background:#f59e0b;"></div></div>
        </div>
        <div style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);padding:14px;border-radius:14px;margin-top:auto;">
          <div style="font-size:12px;font-weight:700;color:#6ee7b7;">Recommandation Clinique</div>
          <div style="font-size:11px;color:#cbd5e1;margin-top:4px;line-height:1.45;">Prise en charge locale niveau CSI • Synchronisation DHIS2 différée prête dès retour réseau.</div>
        </div>
      </div>
      <div class="dash">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div>
            <span class="pill" style="background:rgba(16,185,129,0.16);color:#34d399;margin-bottom:10px;">HealthTech IA • PyTorch + FastAPI + Flutter 3</span>
            <h1 style="font-size:26px;font-weight:800;">Surveillance Épidémiologique CUSUM / EARS</h1>
            <p style="font-size:13px;color:#94a3b8;margin-top:4px;">Détection précoce des dermatoses tropicales & interopérabilité sanitaire DHIS2</p>
          </div>
          <span class="pill" style="background:rgba(56,189,248,0.16);color:#7dd3fc;">DHIS2 Sync Ready</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
          <div style="background:rgba(30,41,59,0.65);padding:16px;border-radius:14px;border:1px solid rgba(148,163,184,0.12);">
            <div style="font-size:12px;color:#94a3b8;">Cas triés hors-ligne</div>
            <div style="font-size:28px;font-weight:800;color:#34d399;margin-top:4px;">1 420</div>
          </div>
          <div style="background:rgba(30,41,59,0.65);padding:16px;border-radius:14px;border:1px solid rgba(148,163,184,0.12);">
            <div style="font-size:12px;color:#94a3b8;">Précision Modèle ONNX</div>
            <div style="font-size:28px;font-weight:800;color:#fff;margin-top:4px;">94.8%</div>
          </div>
          <div style="background:rgba(30,41,59,0.65);padding:16px;border-radius:14px;border:1px solid rgba(148,163,184,0.12);">
            <div style="font-size:12px;color:#94a3b8;">Alertes foyers EARS</div>
            <div style="font-size:28px;font-weight:800;color:#fbbf24;margin-top:4px;">2 Districts</div>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:10px;color:#cbd5e1;">
            <strong>Courbe hebdomadaire des cas dermatologiques par district sanitaire</strong>
            <span style="color:#34d399;">Seuil CUSUM normal</span>
          </div>
          <div class="chart-bars">
            <div class="col"><div class="b" style="height:52px"></div><span style="font-size:11px;color:#94a3b8">S1</span></div>
            <div class="col"><div class="b" style="height:68px"></div><span style="font-size:11px;color:#94a3b8">S2</span></div>
            <div class="col"><div class="b" style="height:61px"></div><span style="font-size:11px;color:#94a3b8">S3</span></div>
            <div class="col"><div class="b" style="height:84px"></div><span style="font-size:11px;color:#94a3b8">S4</span></div>
            <div class="col"><div class="b" style="height:76px"></div><span style="font-size:11px;color:#94a3b8">S5</span></div>
            <div class="col"><div class="b" style="height:112px;background:linear-gradient(180deg,#fbbf24,#d97706)"></div><span style="font-size:11px;color:#fbbf24">S6</span></div>
            <div class="col"><div class="b" style="height:90px"></div><span style="font-size:11px;color:#94a3b8">S7</span></div>
            <div class="col"><div class="b" style="height:64px"></div><span style="font-size:11px;color:#94a3b8">S8</span></div>
          </div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'nyangopress',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: linear-gradient(135deg, #0c4a6e 0%, #0f172a 55%, #020617 100%);
        color: #f8fafc;
        padding: 36px;
      }
      .board {
        height: 100%;
        background: rgba(15,23,42,0.9);
        border: 1px solid rgba(56,189,248,0.3);
        border-radius: 24px;
        padding: 28px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 30px 70px rgba(0,0,0,0.55);
      }
      .cols { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
      .stage {
        background: rgba(30,41,59,0.65);
        border: 1px solid rgba(148,163,184,0.15);
        border-radius: 16px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .ticket {
        background: rgba(15,23,42,0.9);
        border: 1px solid rgba(56,189,248,0.22);
        border-radius: 12px;
        padding: 13px;
        font-size: 12px;
      }
    </style></head><body>
      <div class="board">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
              <span class="pill" style="background:rgba(25,181,198,0.2);color:#67e8f9;">NyangoPress ERP • FR | EN</span>
              <span class="pill" style="background:rgba(139,92,246,0.2);color:#c4b5fd;">.NET 10 • C# 14 • PostgreSQL 17</span>
            </div>
            <h1 style="font-size:27px;font-weight:800;">Plateforme Connectée de Gestion de Pressing</h1>
            <p style="color:#94a3b8;font-size:13px;margin-top:3px;">Traçabilité QR Code • Notifications WhatsApp / SMS / Email • Livraison temps réel & Fidélité</p>
          </div>
          <div style="text-align:right;background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.35);padding:14px 20px;border-radius:16px;">
            <div style="font-size:11px;color:#6ee7b7;text-transform:uppercase;">Chiffre du jour</div>
            <div style="font-size:25px;font-weight:800;color:#fff;">485 500 FCFA</div>
          </div>
        </div>
        <div class="cols">
          <div class="stage">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#7dd3fc;"><span>1. Réception QR</span><span>14</span></div>
            <div class="ticket"><strong>#NP-2084 • Costume 3 pièces</strong><div style="color:#94a3b8;margin-top:4px;">Client : M. Nkoa • Étiquette QR générée</div></div>
            <div class="ticket"><strong>#NP-2085 • Robe de soirée soie</strong><div style="color:#94a3b8;margin-top:4px;">Traitement délicat • Express 24h</div></div>
          </div>
          <div class="stage">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#fcd34d;"><span>2. Nettoyage & Soin</span><span>9</span></div>
            <div class="ticket"><strong>#NP-2079 • Lot Hôtel Prestige</strong><div style="color:#94a3b8;margin-top:4px;">28 draps & housses • Machine #02</div></div>
            <div class="ticket"><strong>#NP-2081 • Boubou brodé</strong><div style="color:#94a3b8;margin-top:4px;">Contrôle qualité validé</div></div>
          </div>
          <div class="stage">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#c4b5fd;"><span>3. Prêt & Notifié</span><span>11</span></div>
            <div class="ticket" style="border-color:rgba(16,185,129,0.45);"><strong>#NP-2071 • Mme Biya</strong><div style="color:#34d399;margin-top:4px;">✓ Alerte WhatsApp envoyée auto</div></div>
            <div class="ticket"><strong>#NP-2074 • Cabinet Juridique</strong><div style="color:#94a3b8;margin-top:4px;">Facture PDF + +120 pts fidélité</div></div>
          </div>
          <div class="stage">
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:#34d399;"><span>4. Livraison Live</span><span>6</span></div>
            <div class="ticket"><strong>#NP-2068 • Bastos, Yaoundé</strong><div style="color:#67e8f9;margin-top:4px;">Livreur en route • ETA 12 min</div></div>
            <div class="ticket"><strong>#NP-2065 • Omnisports</strong><div style="color:#34d399;margin-top:4px;">Livré • Paiement Mobile Money</div></div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;background:rgba(2,6,23,0.55);padding:16px 20px;border-radius:16px;border:1px solid rgba(148,163,184,0.12);font-size:13px;">
          <div><span style="color:#94a3b8;"> Commandes actives :</span> <strong style="color:#fff;">40 lots</strong></div>
          <div><span style="color:#94a3b8;"> Taux de retrait J+1 :</span> <strong style="color:#34d399;">96.4%</strong></div>
          <div><span style="color:#94a3b8;"> Stock solvants éco :</span> <strong style="color:#67e8f9;">Optimal (82%)</strong></div>
          <div><span style="color:#94a3b8;"> Clients fidélisés :</span> <strong style="color:#fcd34d;">1 280 membres</strong></div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'sentinel',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: radial-gradient(circle at 20% 20%, #1e1b4b 0%, #090d16 65%, #020617 100%);
        color: #f8fafc;
        padding: 36px;
      }
      .panel {
        height: 100%;
        background: rgba(9, 13, 22, 0.94);
        border: 1px solid rgba(99, 102, 241, 0.35);
        border-radius: 22px;
        padding: 26px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 30px 70px rgba(0,0,0,0.65);
      }
      .engines { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .eng {
        background: rgba(30,41,59,0.55);
        border: 1px solid rgba(99,102,241,0.24);
        border-radius: 12px;
        padding: 13px;
      }
      .term {
        background: #020617;
        border: 1px solid rgba(52,211,153,0.28);
        border-radius: 14px;
        padding: 16px 20px;
        font-family: Consolas, 'Courier New', monospace;
        font-size: 12.5px;
        line-height: 1.65;
        color: #cbd5e1;
      }
    </style></head><body>
      <div class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="display:flex;gap:8px;margin-bottom:8px;">
              <span class="pill" style="background:rgba(16,185,129,0.16);color:#34d399;">● PROTECTION ACTIVE • EDR v2.2</span>
              <span class="pill" style="background:rgba(99,102,241,0.2);color:#a5b4fc;">.NET 10 LTS • C# • YARA • Local AI</span>
            </div>
            <h1 style="font-size:27px;font-weight:800;">SENTINEL v2 — Endpoint Detection & Response</h1>
            <p style="font-size:13px;color:#94a3b8;margin-top:2px;">Défense en profondeur 8 moteurs • Corrélation Markovienne • Inférence IA 100% locale Windows x64</p>
          </div>
          <div style="text-align:center;padding:14px 22px;border-radius:16px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);">
            <div style="font-size:11px;color:#6ee7b7;">SCORE DE RISQUE HÔTE</div>
            <div style="font-size:28px;font-weight:900;color:#34d399;">0.02 / 1.0</div>
          </div>
        </div>
        <div class="engines">
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 01</div><strong style="font-size:14px;">Analyse YARA Temps Réel</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">4 820 règles chargées</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 02</div><strong style="font-size:14px;">Chaînes de Markov</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">Corrélation séquentielle</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 03</div><strong style="font-size:14px;">Inspection Processus & mémoire</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">Anti-injection actif</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 04</div><strong style="font-size:14px;">IA Anomalie Locale</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">Zéro fuite cloud</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 05</div><strong style="font-size:14px;">Surveillance Registre & Boot</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">Persistance bloquée</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 06</div><strong style="font-size:14px;">Bouclier Anti-Ransomware</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">Entropie I/O normale</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 07</div><strong style="font-size:14px;">Télémétrie Réseau TCP/DNS</strong><div style="font-size:11px;color:#34d399;margin-top:4px;">0 C2 suspect</div></div>
          <div class="eng"><div style="font-size:11px;color:#818cf8;">MOTEUR 08</div><strong style="font-size:14px;">Quarantaine Automatisée</strong><div style="font-size:11px;color:#fbbf24;margin-top:4px;">2 menaces isolées</div></div>
        </div>
        <div class="term">
          <div><span style="color:#34d399;">[10:42:18.104]</span> [MARKOV-CORRELATOR] Sequence P(powershell -> encoded_cmd -> net_connect) = <span style="color:#f87171;font-weight:700;">0.97 (CRITICAL)</span></div>
          <div><span style="color:#34d399;">[10:42:18.109]</span> [YARA-SCANNER] Matched rule <span style="color:#fbbf24;">SUSP_Obfuscated_Dropper_Gen</span> on PID 9412</div>
          <div><span style="color:#34d399;">[10:42:18.112]</span> [RESPONSE-ENGINE] Process 9412 suspended &amp; isolated in encrypted vault • Admin alerted</div>
          <div><span style="color:#38bdf8;">[10:42:19.000]</span> [HEARTBEAT] Sentinel Windows Service steady • CPU 0.7% • RAM 44 MB</div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'nexus',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: linear-gradient(135deg, #3b0764 0%, #1e1b4b 50%, #0f172a 100%);
        color: #f8fafc;
        padding: 36px;
      }
      .app {
        height: 100%;
        background: rgba(15,23,42,0.9);
        border: 1px solid rgba(192,132,252,0.3);
        border-radius: 24px;
        display: grid;
        grid-template-columns: 230px 1fr 290px;
        overflow: hidden;
        box-shadow: 0 30px 70px rgba(0,0,0,0.55);
      }
      .ch { padding: 22px 18px; background: rgba(2,6,23,0.55); border-right: 1px solid rgba(148,163,184,0.12); }
      .msg { background: rgba(30,41,59,0.65); padding: 14px 16px; border-radius: 14px; margin-bottom: 12px; border: 1px solid rgba(148,163,184,0.12); }
    </style></head><body>
      <div class="app">
        <div class="ch">
          <div style="font-size:18px;font-weight:800;color:#e9d5ff;margin-bottom:4px;">Nexus Hub</div>
          <div style="font-size:11px;color:#94a3b8;margin-bottom:18px;">Laravel • Blade • MySQL • Realtime</div>
          <div style="font-size:11px;color:#a78bfa;font-weight:700;text-transform:uppercase;margin-bottom:8px;">Salons Temps Réel</div>
          <div style="padding:9px 12px;background:rgba(168,85,247,0.22);border-radius:9px;color:#f3e8ff;font-size:13px;font-weight:600;margin-bottom:6px;"># lancement-produit</div>
          <div style="padding:9px 12px;color:#cbd5e1;font-size:13px;"># équipe-dev-fullstack</div>
          <div style="padding:9px 12px;color:#cbd5e1;font-size:13px;"># design-ui-ux</div>
          <div style="padding:9px 12px;color:#cbd5e1;font-size:13px;margin-bottom:18px;"># annonces-rh</div>
          <div style="font-size:11px;color:#a78bfa;font-weight:700;text-transform:uppercase;margin-bottom:8px;">Modules Intégrés</div>
          <div style="padding:8px 12px;color:#cbd5e1;font-size:13px;">📹 Réunions Vidéo (2 actives)</div>
          <div style="padding:8px 12px;color:#cbd5e1;font-size:13px;">📊 Sondages d'équipe</div>
          <div style="padding:8px 12px;color:#cbd5e1;font-size:13px;">📚 Base de Connaissances</div>
        </div>
        <div style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid rgba(148,163,184,0.12);">
              <div><strong style="font-size:18px;"># lancement-produit</strong><div style="font-size:12px;color:#94a3b8;">14 membres connectés • Chat, réunions & articles collaboratifs</div></div>
              <span class="pill" style="background:rgba(16,185,129,0.18);color:#34d399;">● Réunion Audio en cours</span>
            </div>
            <div class="msg">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><strong style="color:#c084fc;">Débora Akwa (Lead Dev)</strong><span style="color:#64748b;">09:45</span></div>
              <div style="font-size:13.5px;color:#e2e8f0;">La nouvelle documentation API et le module de sondage temps réel sont publiés dans la Knowledge Base !</div>
            </div>
            <div class="msg">
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><strong style="color:#38bdf8;">Marc T. (Product Manager)</strong><span style="color:#64748b;">09:47</span></div>
              <div style="font-size:13.5px;color:#e2e8f0;">Super fluide ! On valide la date de mise en production via le sondage ci-contre.</div>
            </div>
            <div class="msg" style="border-color:rgba(192,132,252,0.35);background:rgba(88,28,135,0.22);">
              <div style="font-size:12px;color:#e9d5ff;font-weight:700;margin-bottom:8px;">📊 SONDAGE ÉQUIPE : Créneau Déploiement v2.4</div>
              <div style="font-size:12px;margin-bottom:6px;display:flex;justify-content:space-between;"><span>Mardi 14h00 (Recommandé)</span><strong>78%</strong></div>
              <div style="height:8px;background:rgba(255,255,255,0.1);border-radius:99px;margin-bottom:10px;"><div style="width:78%;height:100%;background:#c084fc;border-radius:99px;"></div></div>
              <div style="font-size:12px;display:flex;justify-content:space-between;"><span>Jeudi 10h00</span><strong>22%</strong></div>
            </div>
          </div>
          <div style="background:rgba(2,6,23,0.6);padding:13px 18px;border-radius:12px;border:1px solid rgba(148,163,184,0.18);font-size:13px;color:#64748b;">Écrire un message dans #lancement-produit, partager un article ou lancer un appel...</div>
        </div>
        <div style="padding:22px;border-left:1px solid rgba(148,163,184,0.12);background:rgba(2,6,23,0.35);display:flex;flex-direction:column;gap:14px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#c084fc;">📚 Knowledge Base Wiki</div>
          <div style="background:rgba(30,41,59,0.65);padding:14px;border-radius:12px;font-size:12.5px;">
            <strong>Architecture & Guide Onboarding</strong>
            <p style="color:#94a3b8;margin-top:5px;line-height:1.45;">Procédures internes, conventions Git & API documentées pour toute l'entreprise.</p>
          </div>
          <div style="background:rgba(30,41,59,0.65);padding:14px;border-radius:12px;font-size:12.5px;">
            <strong>Compte-rendu Sprint #12</strong>
            <p style="color:#94a3b8;margin-top:5px;line-height:1.45;">Vélocité +24% • Zéro bug bloquant en recette client.</p>
          </div>
          <div style="margin-top:auto;background:linear-gradient(135deg,#7e22ce,#4f46e5);padding:16px;border-radius:14px;">
            <div style="font-size:13px;font-weight:700;">Point de connexion unifié</div>
            <div style="font-size:11.5px;color:#e9d5ff;margin-top:4px;">Remplace 4 outils dispersés par un seul espace sécurisé.</div>
          </div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'nextstar',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: radial-gradient(circle at 80% 20%, #065f46 0%, #0f172a 55%, #020617 100%);
        color: #f8fafc;
        padding: 36px;
      }
      .wrap {
        height: 100%;
        background: rgba(15,23,42,0.92);
        border: 1px solid rgba(16,185,129,0.32);
        border-radius: 24px;
        padding: 28px;
        display: grid;
        grid-template-columns: 1.2fr 0.8fr;
        gap: 24px;
        box-shadow: 0 30px 70px rgba(0,0,0,0.55);
      }
      .stat-row { margin-bottom: 12px; }
      .stat-bar { height: 9px; background: rgba(255,255,255,0.1); border-radius: 99px; margin-top: 5px; overflow: hidden; }
      .stat-bar > div { height: 100%; border-radius: 99px; background: linear-gradient(90deg, #10b981, #34d399); }
    </style></head><body>
      <div class="wrap">
        <div style="display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;gap:8px;margin-bottom:10px;">
              <span class="pill" style="background:rgba(16,185,129,0.18);color:#34d399;">NextStar Scouting PWA</span>
              <span class="pill" style="background:rgba(59,130,246,0.18);color:#93c5fd;">.NET 10 • Blazor WebAssembly</span>
            </div>
            <h1 style="font-size:26px;font-weight:800;">Détection de Talents & Gestion de Carrière</h1>
            <p style="font-size:13px;color:#94a3b8;margin-top:4px;">Algorithme StarScore explicable par poste • Scouting mobile-first & Simulateur NextStar Arena</p>
          </div>
          <div style="background:rgba(30,41,59,0.65);border:1px solid rgba(148,163,184,0.15);border-radius:18px;padding:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
              <div>
                <div style="font-size:18px;font-weight:800;">Samuel E. Junior • Milieu Créatif (U19)</div>
                <div style="font-size:12px;color:#94a3b8;">Académie Yaoundé • Archétype : Meneur Box-to-Box • Confiance 94%</div>
              </div>
              <div style="background:linear-gradient(135deg,#10b981,#059669);padding:10px 16px;border-radius:14px;text-align:center;">
                <div style="font-size:10px;text-transform:uppercase;">StarScore</div>
                <div style="font-size:24px;font-weight:900;">89.4</div>
              </div>
            </div>
            <div class="stat-row"><div style="display:flex;justify-content:space-between;font-size:12.5px;"><span>Vision du jeu & Passes progressives</span><strong>92 / 100</strong></div><div class="stat-bar"><div style="width:92%"></div></div></div>
            <div class="stat-row"><div style="display:flex;justify-content:space-between;font-size:12.5px;"><span>Vitesse d'exécution & Dribble</span><strong>88 / 100</strong></div><div class="stat-bar"><div style="width:88%"></div></div></div>
            <div class="stat-row"><div style="display:flex;justify-content:space-between;font-size:12.5px;"><span>Pressing & Volume athlétique</span><strong>85 / 100</strong></div><div class="stat-bar"><div style="width:85%"></div></div></div>
            <div class="stat-row" style="margin:0;"><div style="display:flex;justify-content:space-between;font-size:12.5px;"><span>Facteur potentiel d'âge (U19)</span><strong>+1.18x</strong></div><div class="stat-bar"><div style="width:94%;background:linear-gradient(90deg,#f59e0b,#fbbf24)"></div></div></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font-size:12px;">
            <div style="background:rgba(2,6,23,0.55);padding:13px;border-radius:12px;"><strong>148 Joueurs</strong><div style="color:#94a3b8;margin-top:2px;">Suivis en base</div></div>
            <div style="background:rgba(2,6,23,0.55);padding:13px;border-radius:12px;"><strong>Mode Terrain</strong><div style="color:#34d399;margin-top:2px;">PWA Hors-ligne</div></div>
            <div style="background:rgba(2,6,23,0.55);padding:13px;border-radius:12px;"><strong>Explicabilité IA</strong><div style="color:#fbbf24;margin-top:2px;">Pondération claire</div></div>
          </div>
        </div>
        <div style="background:linear-gradient(180deg,#064e3b,#065f46);border-radius:20px;padding:22px;border:2px solid rgba(52,211,153,0.4);display:flex;flex-direction:column;justify-content:space-between;position:relative;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:14px;letter-spacing:0.04em;">NEXTSTAR ARENA • 4-3-3</strong>
            <span class="pill" style="background:rgba(0,0,0,0.35);color:#a7f3d0;">Simulation Seed #402</span>
          </div>
          <div style="border:2px solid rgba(255,255,255,0.28);border-radius:14px;height:360px;display:flex;flex-direction:column;justify-content:space-around;padding:18px;background:repeating-linear-gradient(0deg,rgba(255,255,255,0.03) 0px,rgba(255,255,255,0.03) 36px,transparent 36px,transparent 72px);">
            <div style="display:flex;justify-content:space-around;"><span class="pill" style="background:#0f172a;color:#34d399;">LW 84</span><span class="pill" style="background:#f59e0b;color:#0f172a;">CF 91 ★</span><span class="pill" style="background:#0f172a;color:#34d399;">RW 86</span></div>
            <div style="display:flex;justify-content:space-around;"><span class="pill" style="background:#0f172a;color:#fff;">CM 82</span><span class="pill" style="background:#10b981;color:#022c22;font-weight:800;">CAM 89.4</span><span class="pill" style="background:#0f172a;color:#fff;">CDM 85</span></div>
            <div style="display:flex;justify-content:space-around;"><span class="pill" style="background:#0f172a;color:#cbd5e1;">LB</span><span class="pill" style="background:#0f172a;color:#cbd5e1;">CB</span><span class="pill" style="background:#0f172a;color:#cbd5e1;">CB</span><span class="pill" style="background:#0f172a;color:#cbd5e1;">RB</span></div>
          </div>
          <div style="background:rgba(2,6,23,0.55);padding:14px;border-radius:12px;font-size:12px;color:#d1fae5;">
            <strong>Indice de synergie collective : 91%</strong><br>Simulation déterministe des actions clés et compatibilité tactique.
          </div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'pharmastock',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: linear-gradient(135deg, #ecfeff 0%, #e0f2fe 50%, #f1f5f9 100%);
        color: #0f172a;
        padding: 36px;
      }
      .card {
        height: 100%;
        background: #ffffff;
        border: 1px solid #bae6fd;
        border-radius: 24px;
        padding: 28px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 25px 60px rgba(15,23,42,0.12);
      }
      table { width: 100%; border-collapse: collapse; font-size: 13px; }
      th { text-align: left; color: #64748b; font-size: 11.5px; text-transform: uppercase; padding: 10px 12px; border-bottom: 2px solid #e2e8f0; }
      td { padding: 13px 12px; border-bottom: 1px solid #f1f5f9; font-weight: 500; }
    </style></head><body>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="display:flex;gap:8px;margin-bottom:8px;">
              <span class="pill" style="background:#dcfce7;color:#15803d;">PharmaStock • Officine Connectée</span>
              <span class="pill" style="background:#e0f2fe;color:#0369a1;">Python • Django • SQL • Responsive</span>
            </div>
            <h1 style="font-size:27px;font-weight:800;color:#0f172a;">Gestion Intelligente de Stock Pharmaceutique</h1>
            <p style="font-size:13px;color:#475569;margin-top:3px;">Traçabilité des lots • Alertes automatiques de péremption & seuils critiques de réapprovisionnement</p>
          </div>
          <div style="background:#0284c7;color:#fff;padding:14px 22px;border-radius:16px;text-align:right;">
            <div style="font-size:11px;opacity:0.9;">DISPONIBILITÉ MÉDICAMENTS</div>
            <div style="font-size:28px;font-weight:800;">98.4%</div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:16px;border-radius:14px;"><div style="font-size:12px;color:#64748b;">Références actives</div><div style="font-size:26px;font-weight:800;color:#0f172a;margin-top:4px;">2 640</div></div>
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;padding:16px;border-radius:14px;"><div style="font-size:12px;color:#15803d;">Entrées validées (mois)</div><div style="font-size:26px;font-weight:800;color:#166534;margin-top:4px;">+418 lots</div></div>
          <div style="background:#fffbeb;border:1px solid #fde68a;padding:16px;border-radius:14px;"><div style="font-size:12px;color:#b45309;">Péremption &lt; 60 jours</div><div style="font-size:26px;font-weight:800;color:#d97706;margin-top:4px;">7 lots</div></div>
          <div style="background:#fef2f2;border:1px solid #fecaca;padding:16px;border-radius:14px;"><div style="font-size:12px;color:#b91c1c;">Ruptures évitées</div><div style="font-size:26px;font-weight:800;color:#dc2626;margin-top:4px;">12 commandes</div></div>
        </div>
        <div style="border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;">
          <table>
            <thead><tr style="background:#f8fafc;"><th>Médicament / DCI</th><th>N° de Lot</th><th>Quantité Stock</th><th>Expiration</th><th>Statut Automatique</th></tr></thead>
            <tbody>
              <tr><td><strong>Amoxicilline 500 mg</strong> (Boîte de 12)</td><td>LOT-AX904</td><td>340 boîtes</td><td>11 / 2028</td><td><span class="pill" style="background:#dcfce7;color:#15803d;">Stock Optimal</span></td></tr>
              <tr><td><strong>Paracétamol 1000 mg</strong> (Comprimés)</td><td>LOT-PR211</td><td>520 boîtes</td><td>06 / 2028</td><td><span class="pill" style="background:#dcfce7;color:#15803d;">Stock Optimal</span></td></tr>
              <tr><td><strong>Artéméther + Luméfantrine</strong></td><td>LOT-AL108</td><td>42 boîtes</td><td>02 / 2027</td><td><span class="pill" style="background:#fef3c7;color:#b45309;">Seuil Réappro.</span></td></tr>
              <tr><td><strong>Insuline Rapide 100 UI/ml</strong> (Frigo)</td><td>LOT-IN054</td><td>18 flacons</td><td>01 / 2027</td><td><span class="pill" style="background:#e0f2fe;color:#0369a1;">Chaîne du froid OK</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'guardian-ai',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: radial-gradient(circle at 50% 20%, #1d4ed8 0%, #0f172a 58%, #020617 100%);
        color: #f8fafc;
        padding: 36px;
        display: grid;
        grid-template-columns: 1fr 320px 320px;
        gap: 24px;
        align-items: center;
      }
      .mob {
        height: 650px;
        background: #090d16;
        border: 3px solid #334155;
        border-radius: 36px;
        padding: 20px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 25px 60px rgba(0,0,0,0.6);
      }
      .sos {
        width: 148px;
        height: 148px;
        border-radius: 50%;
        margin: 18px auto;
        background: radial-gradient(circle, #ef4444, #b91c1c);
        box-shadow: 0 0 0 14px rgba(239,68,68,0.18), 0 0 0 28px rgba(239,68,68,0.08);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        font-size: 28px;
      }
    </style></head><body>
      <div style="padding-right:10px;">
        <span class="pill" style="background:rgba(59,130,246,0.22);color:#93c5fd;margin-bottom:14px;">Flutter • Dart • Android & iOS</span>
        <h1 style="font-size:36px;font-weight:900;line-height:1.15;">GUARDIAN-AI</h1>
        <p style="font-size:16px;color:#cbd5e1;margin-top:12px;line-height:1.6;">Application mobile intelligente dédiée à votre sécurité personnelle et à la protection de vos proches en temps réel.</p>
        <div style="margin-top:24px;display:flex;flex-direction:column;gap:12px;font-size:13.5px;color:#e2e8f0;">
          <div style="background:rgba(30,41,59,0.65);padding:13px 16px;border-radius:12px;border-left:3px solid #ef4444;">🚨 Alerte SOS instantanée & partage GPS en direct</div>
          <div style="background:rgba(30,41,59,0.65);padding:13px 16px;border-radius:12px;border-left:3px solid #3b82f6;">🛡️ Cercle de confiance familial & suivi de trajet</div>
          <div style="background:rgba(30,41,59,0.65);padding:13px 16px;border-radius:12px;border-left:3px solid #10b981;">🤖 Détection intelligente d'anomalies de parcours</div>
        </div>
      </div>
      <div class="mob">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;"><span>GUARDIAN-AI</span><span style="color:#34d399;">● Bouclier Actif</span></div>
        <div style="text-align:center;">
          <div style="font-size:16px;font-weight:700;">Assistance d'Urgence</div>
          <div style="font-size:12px;color:#94a3b8;margin-top:4px;">Maintenir 2s ou secouer le téléphone</div>
          <div class="sos">SOS<span style="font-size:11px;font-weight:600;margin-top:2px;">ALERTE LIVE</span></div>
        </div>
        <div style="background:rgba(30,41,59,0.75);padding:14px;border-radius:16px;font-size:12px;">
          <div style="color:#93c5fd;font-weight:700;margin-bottom:6px;">Contacts d'urgence prêts (3)</div>
          <div style="display:flex;justify-content:space-between;padding:5px 0;"><span>Maman</span><span style="color:#34d399;">SMS + GPS actif</span></div>
          <div style="display:flex;justify-content:space-between;padding:5px 0;"><span>Frère Junior</span><span style="color:#34d399;">Notif Push prête</span></div>
        </div>
      </div>
      <div class="mob">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#94a3b8;"><span>Trajet Sécurisé</span><span style="color:#60a5fa;">GPS Précis 4m</span></div>
        <div style="background:linear-gradient(160deg,#0f172a,#1e293b);border:1px solid rgba(59,130,246,0.3);border-radius:20px;height:330px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
          <div class="pill" style="background:rgba(16,185,129,0.2);color:#34d399;align-self:flex-start;">Itinéraire : Campus Keyce → Domicile</div>
          <div style="border-left:3px dashed #3b82f6;margin-left:14px;padding-left:16px;display:flex;flex-direction:column;gap:22px;font-size:12.5px;">
            <div><strong>Départ 18:15</strong><div style="color:#94a3b8;">Titi Garage, Yaoundé</div></div>
            <div><strong style="color:#60a5fa;">Position actuelle • En mouvement</strong><div style="color:#34d399;">Vitesse normale • Zone sûre</div></div>
            <div><strong>Arrivée estimée 18:38</strong><div style="color:#94a3b8;">Notification auto aux proches</div></div>
          </div>
          <div style="font-size:11px;color:#94a3b8;">Enregistrement audio de sécurité prêt en veille</div>
        </div>
        <div style="background:rgba(16,185,129,0.14);border:1px solid rgba(16,185,129,0.35);padding:14px;border-radius:16px;font-size:12px;text-align:center;color:#6ee7b7;font-weight:700;">
          ✓ Protection IA active en arrière-plan
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'whatsapp-p2p',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: radial-gradient(circle at 15% 80%, #064e3b 0%, #0f172a 55%, #020617 100%);
        color: #f8fafc;
        padding: 36px;
      }
      .win {
        height: 100%;
        background: #0b141a;
        border: 1px solid rgba(37,211,102,0.35);
        border-radius: 22px;
        display: grid;
        grid-template-columns: 300px 1fr;
        overflow: hidden;
        box-shadow: 0 30px 70px rgba(0,0,0,0.65);
      }
      .left { background: #111b21; border-right: 1px solid rgba(148,163,184,0.12); padding: 20px; display: flex; flex-direction: column; gap: 10px; }
      .peer { padding: 12px; border-radius: 12px; background: rgba(255,255,255,0.03); font-size: 12.5px; }
      .peer.active { background: rgba(37,211,102,0.14); border: 1px solid rgba(37,211,102,0.35); }
      .bubble { max-width: 74%; padding: 12px 16px; border-radius: 14px; font-size: 13px; line-height: 1.5; margin-bottom: 12px; }
    </style></head><body>
      <div class="win">
        <div class="left">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:16px;color:#25d366;">WhatsApp P2P LAN</strong>
            <span class="pill" style="background:rgba(37,211,102,0.18);color:#4ade80;font-size:10px;">Zéro Serveur</span>
          </div>
          <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">C# • .NET 8 WPF • UDP Multicast 239.255.77.88</div>
          <div class="peer active"><strong>Poste Labo-IA #02</strong><div style="color:#4ade80;font-size:11px;margin-top:3px;">● 192.168.1.24:45680 • Direct TCP</div></div>
          <div class="peer"><strong>PC Salle Réseau #05</strong><div style="color:#94a3b8;font-size:11px;margin-top:3px;">● 192.168.1.31:45681 • QR jumelé</div></div>
          <div class="peer"><strong>Assistant Meta AI Local</strong><div style="color:#38bdf8;font-size:11px;margin-top:3px;">● Réponse intelligente intégrée</div></div>
          <div class="peer"><strong>Chaîne Diffusion Campus</strong><div style="color:#94a3b8;font-size:11px;margin-top:3px;">Statuts & fichiers P2P rapides</div></div>
          <div style="margin-top:auto;background:#0b141a;padding:13px;border-radius:12px;border:1px solid rgba(37,211,102,0.22);font-size:11.5px;color:#cbd5e1;">
            <strong style="color:#4ade80;">Découverte LAN Automatique</strong><br>Appels Audio/Vidéo caméra, transfert de fichiers lourds & statuts sans Internet.
          </div>
        </div>
        <div style="padding:24px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(circle at center,#111b21,#0b141a);">
          <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:1px solid rgba(148,163,184,0.12);">
            <div><strong>Poste Labo-IA #02 (192.168.1.24)</strong><div style="font-size:12px;color:#4ade80;">Session Peer-to-Peer directe active • Latence LAN 1.2 ms</div></div>
            <div style="display:flex;gap:8px;">
              <span class="pill" style="background:rgba(56,189,248,0.16);color:#7dd3fc;">📹 Appel Vidéo</span>
              <span class="pill" style="background:rgba(37,211,102,0.16);color:#4ade80;">🔗 QR Connect</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;padding:10px 0;">
            <div class="bubble" style="background:#202c33;align-self:flex-start;">Salut Débora ! Le réseau Internet du bâtiment est coupé, est-ce que la découverte UDP Multicast fonctionne toujours ?</div>
            <div class="bubble" style="background:#005c4b;align-self:flex-end;">100 % opérationnel ! Tous les postes du réseau local se détectent automatiquement sans aucun serveur central.</div>
            <div class="bubble" style="background:#202c33;align-self:flex-start;">Impressionnant ! Je t'envoie l'archive du dataset (420 Mo) en direct P2P TCP.</div>
            <div class="bubble" style="background:#005c4b;align-self:flex-end;"><strong>📦 dataset-vision-v2.zip (420 Mo)</strong><div style="font-size:11px;color:#a7f3d0;margin-top:4px;">✓ Reçu à 84 Mo/s sur le LAN • Vérification SHA-256 OK</div></div>
          </div>
          <div style="background:#202c33;padding:13px 18px;border-radius:12px;font-size:13px;color:#94a3b8;display:flex;justify-content:space-between;">
            <span>Message P2P chiffré, fichier ou @MetaAI...</span>
            <span style="color:#25d366;font-weight:700;">Envoyer ➤</span>
          </div>
        </div>
      </div>
    </body></html>`,
  },
  {
    slug: 'saveurs',
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseStyles}
      body {
        background: linear-gradient(135deg, #fff7ed 0%, #ffedd5 55%, #fef2f2 100%);
        color: #1c1917;
        padding: 36px;
      }
      .site {
        height: 100%;
        background: #ffffff;
        border: 1px solid #fed7aa;
        border-radius: 24px;
        padding: 28px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        box-shadow: 0 25px 60px rgba(124,45,18,0.12);
      }
      .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
      .rcard {
        border: 1px solid #ffedd5;
        border-radius: 18px;
        overflow: hidden;
        background: #fffaf5;
      }
      .rbanner { height: 125px; padding: 16px; display: flex; align-items: flex-end; color: #fff; font-weight: 800; font-size: 18px; }
    </style></head><body>
      <div class="site">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:24px;font-weight:900;color:#ea580c;">🍳 Saveurs du Monde</span>
            <span class="pill" style="background:#ffedd5;color:#c2410c;">Cheffe de Projet • Équipe de 5</span>
          </div>
          <div style="display:flex;gap:8px;">
            <span class="pill" style="background:#ea580c;color:#fff;">Toutes</span>
            <span class="pill" style="background:#f5f5f4;color:#44403c;">Cameroun & Afrique</span>
            <span class="pill" style="background:#f5f5f4;color:#44403c;">Asie & Europe</span>
            <span class="pill" style="background:#fef2f2;color:#dc2626;">♥ Favoris (12)</span>
          </div>
        </div>
        <div style="background:linear-gradient(120deg,#9a3412,#ea580c);color:#fff;padding:24px 28px;border-radius:20px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.1em;color:#fed7aa;">Expérience Web 100% Responsive • HTML5 • CSS3 • JS Vanilla</div>
            <h2 style="font-size:26px;font-weight:800;margin-top:6px;">Explorez, filtrez et adaptez vos recettes préférées</h2>
            <p style="font-size:13px;color:#ffedd5;margin-top:4px;">Recherche instantanée, calculateur dynamique de portions et sauvegarde locale des favoris.</p>
          </div>
          <div style="background:#fff;color:#9a3412;padding:12px 20px;border-radius:12px;font-weight:800;font-size:13px;">Calculateur Portions : 4 pers.</div>
        </div>
        <div class="grid">
          <div class="rcard">
            <div class="rbanner" style="background:linear-gradient(135deg,#15803d,#166534);">Ndolé Royal aux Crevettes</div>
            <div style="padding:16px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#78716c;"><span>⏱ 45 min • Cameroun</span><span style="color:#ea580c;font-weight:700;">★ 4.9</span></div>
              <p style="font-size:12.5px;color:#44403c;margin-top:8px;">Feuilles de ndolé fraîches, arachides grillées, crevettes et plantains mûrs.</p>
            </div>
          </div>
          <div class="rcard">
            <div class="rbanner" style="background:linear-gradient(135deg,#b45309,#d97706);">Poulet DG Traditionnel</div>
            <div style="padding:16px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#78716c;"><span>⏱ 50 min • Gastronomie</span><span style="color:#ea580c;font-weight:700;">★ 5.0</span></div>
              <p style="font-size:12.5px;color:#44403c;margin-top:8px;">Poulet fermier doré, plantains frits, légumes croquants et épices parfumées.</p>
            </div>
          </div>
          <div class="rcard">
            <div class="rbanner" style="background:linear-gradient(135deg,#be123c,#e11d48);">Pâtisserie & Desserts Fins</div>
            <div style="padding:16px;">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#78716c;"><span>⏱ 30 min • International</span><span style="color:#ea580c;font-weight:700;">★ 4.8</span></div>
              <p style="font-size:12.5px;color:#44403c;margin-top:8px;">Dosage automatique des ingrédients selon le nombre de convives sélectionnés.</p>
            </div>
          </div>
        </div>
      </div>
    </body></html>`,
  },
];

for (const proj of projects) {
  renderHtmlToPng(
    proj.slug,
    proj.html,
    1200,
    750,
    path.join(OUT_PROJECTS, `${proj.slug}.png`)
  );
}

// Render 1200x630 Open Graph Social Share Banner with Debora's retouched studio portrait
const portraitPath = pathToFileURL(path.join(OUT_IMAGES, 'debora-portrait.jpg')).href;
const ogHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Inter, sans-serif;
    background: radial-gradient(circle at 18% 20%, #1e3a8a 0%, #0b1120 55%, #050811 100%);
    color: #f8fafc;
    display: grid;
    grid-template-columns: 1.35fr 0.65fr;
    align-items: center;
    padding: 56px 64px;
    position: relative;
  }
  .glow {
    position: absolute;
    width: 460px;
    height: 460px;
    right: 45px;
    top: 85px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(37,99,235,0.42), rgba(245,158,11,0.18), transparent 70%);
    z-index: 0;
  }
  .left { position: relative; z-index: 2; padding-right: 32px; }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 999px;
    background: rgba(16, 185, 129, 0.16);
    border: 1px solid rgba(52, 211, 153, 0.4);
    color: #6ee7b7;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 20px;
  }
  h1 {
    font-size: 44px;
    font-weight: 900;
    line-height: 1.12;
    letter-spacing: -0.02em;
    color: #ffffff;
  }
  .role {
    font-size: 24px;
    font-weight: 700;
    margin-top: 12px;
    background: linear-gradient(90deg, #60a5fa, #fbbf24);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .desc {
    margin-top: 16px;
    font-size: 17px;
    line-height: 1.55;
    color: #cbd5e1;
    max-width: 640px;
  }
  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 26px;
  }
  .tag {
    padding: 7px 14px;
    border-radius: 10px;
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.22);
    font-size: 13.5px;
    font-weight: 600;
    color: #e2e8f0;
  }
  .right {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .frame {
    width: 340px;
    height: 340px;
    border-radius: 34px;
    padding: 7px;
    background: linear-gradient(135deg, #3b82f6, #f59e0b, #10b981);
    box-shadow: 0 30px 65px rgba(0,0,0,0.65);
  }
  .frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 28px;
    display: block;
  }
  .loc {
    margin-top: 18px;
    padding: 9px 18px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(245, 158, 11, 0.4);
    font-size: 13.5px;
    font-weight: 700;
    color: #fde68a;
  }
</style></head><body>
  <div class="glow"></div>
  <div class="left">
    <div class="badge">● Disponible pour Missions Freelance • FR / EN</div>
    <h1>AKWA TCHIO<br>DÉBORA PRINCESSE</h1>
    <div class="role">Développeuse Web Full-Stack & Solutions IA</div>
    <p class="desc">Conception d'applications web sur-mesure, plateformes SaaS, solutions mobiles et intelligence artificielle pour entreprises et entrepreneurs ambitieux.</p>
    <div class="tags">
      <span class="tag">Python • Django • FastAPI</span>
      <span class="tag">React • Next.js • TypeScript</span>
      <span class="tag">PHP • Laravel</span>
      <span class="tag">C# • .NET</span>
      <span class="tag">Flutter</span>
      <span class="tag">PostgreSQL • MySQL</span>
    </div>
  </div>
  <div class="right">
    <div class="frame"><img src="${portraitPath}" alt="Akwa Tchio Débora Princesse" /></div>
    <div class="loc">📍 Yaoundé, Cameroun • Remote International</div>
  </div>
</body></html>`;

renderHtmlToPng('og-cover', ogHtml, 1200, 630, path.join(OUT_IMAGES, 'og-cover.png'));

fs.rmSync(TMP_DIR, { recursive: true, force: true });
console.log('All project visuals and OG banner generated successfully!');
