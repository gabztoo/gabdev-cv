// Genera assets/cv-es.pdf a partir de cv/cv-es-cl.html usando Playwright (Chromium).
// Uso: node cv/build-pdf.js
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const src = path.join(__dirname, 'cv-es-cl.html');
  const out = path.join(__dirname, '..', 'assets', 'cv-es.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + src);
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log('PDF generado:', out);
})();
