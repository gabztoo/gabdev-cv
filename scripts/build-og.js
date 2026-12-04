#!/usr/bin/env node
/*
 * Renders the social preview images (1200x630) used by Open Graph / Twitter:
 *   assets/og-pt.jpg, assets/og-en.jpg, assets/og-es.jpg
 *
 * Usage: node scripts/build-og.js   (requires Playwright + Chromium)
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const photo = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'assets/profile.webp')).toString('base64');
const flag = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'assets/flags/cl.svg')).toString('base64');

const TEXT = {
  pt: { role: 'Engenheiro de Software<br>Backend & Full-Stack', chip: 'Disponível para trabalhar no Chile · sem patrocínio de visto', stats: [['20+', 'endpoints REST'], ['5k+', 'mensagens/mês'], ['−40%', 'etapas manuais']] },
  en: { role: 'Software Engineer<br>Backend & Full-Stack', chip: 'Available to work in Chile · no visa sponsorship needed', stats: [['20+', 'REST endpoints'], ['5k+', 'messages/month'], ['−40%', 'manual steps']] },
  es: { role: 'Ingeniero de Software<br>Backend y Full-Stack', chip: 'Disponible para trabajar en Chile · sin patrocinio de visa', stats: [['20+', 'endpoints REST'], ['5k+', 'mensajes/mes'], ['−40 %', 'tareas manuales']] },
};

const page = (t) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; font-family: Inter, Arial, sans-serif; color: #fff; overflow: hidden;
         background: radial-gradient(circle at 78% 40%, rgba(0,82,255,.55) 0%, rgba(0,82,255,0) 45%), #06070a; }
  .wrap { display: flex; height: 100%; padding: 64px 72px; gap: 48px; align-items: center; }
  .left { flex: 1; }
  .chip { display: inline-flex; align-items: center; gap: 12px; padding: 10px 20px; border-radius: 999px;
          background: rgba(16,185,129,.12); border: 2px solid rgba(16,185,129,.45); color: #a7f3d0; font-size: 22px; font-weight: 600; }
  .chip img { width: 28px; height: 28px; border-radius: 50%; }
  h1 { font-size: 66px; font-weight: 800; letter-spacing: -1px; margin: 30px 0 10px; }
  .role { font-size: 40px; line-height: 1.2; font-weight: 600; color: #93c5fd; }
  .stack { margin-top: 22px; font-size: 24px; color: #94a3b8; }
  .stats { display: flex; gap: 18px; margin-top: 30px; }
  .stat { padding: 14px 20px; border-radius: 16px; background: rgba(18,24,40,.85); border: 1px solid rgba(255,255,255,.14); }
  .stat b { display: block; font-size: 32px; font-weight: 800; }
  .stat span { font-size: 18px; color: #94a3b8; }
  .photo { width: 330px; height: 420px; border-radius: 165px 165px 24px 24px; overflow: hidden; border: 3px solid rgba(0,82,255,.6);
           box-shadow: 0 30px 60px rgba(0,0,0,.6); flex-shrink: 0; }
  .photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 15%; }
  .url { position: absolute; bottom: 26px; left: 72px; font-size: 20px; color: #64748b; }
</style></head><body><div class="wrap">
  <div class="left">
    <div class="chip"><img src="${flag}" alt="">${t.chip}</div>
    <h1>Gabriel Gadelha</h1>
    <div class="role">${t.role}</div>
    <div class="stack">Python · Django · PHP · React · Angular · TypeScript</div>
    <div class="stats">${t.stats.map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
  </div>
  <div class="photo"><img src="${photo}" alt=""></div>
</div><div class="url">gabdev-cv.vercel.app</div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [lang, t] of Object.entries(TEXT)) {
    await p.setContent(page(t));
    await p.waitForTimeout(200);
    const out = path.join(ROOT, 'assets', `og-${lang}.jpg`);
    await p.screenshot({ path: out, type: 'jpeg', quality: 88 });
    console.log('wrote', path.relative(ROOT, out));
  }
  await browser.close();
})();
