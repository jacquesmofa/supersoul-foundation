#!/usr/bin/env node
/**
 * Makes the favicon PNGs and the default share card (public/social/supersoul-share.jpg)
 * from public/favicon.svg and the site's own fonts, with headless Chrome.
 * Run by hand after changing the mark: node scripts/brand-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const root = process.cwd();
const svg = fs.readFileSync(path.join(root, 'public/favicon.svg'), 'utf8');
const font = (p) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, 'node_modules', p)).toString('base64')}`;
const chrome = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: chrome, args: ['--no-sandbox'] });
const page = await browser.newPage();

for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
  await page.screenshot({ path: path.join(root, 'public', name), omitBackground: name === 'favicon-32.png' });
}

await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<html><head><style>
@font-face{font-family:Prata;src:url(${font('@fontsource/prata/files/prata-latin-400-normal.woff2')})}
@font-face{font-family:Outfit;src:url(${font('@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:Parisienne;src:url(${font('@fontsource/parisienne/files/parisienne-latin-400-normal.woff2')})}
body{margin:0;width:1200px;height:630px;background:#2B2422;overflow:hidden;position:relative;font-family:Outfit;color:#F6EEDF}
.h{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(247,215,126,.45),rgba(228,180,63,.14) 40%,transparent 70%)}
.g{background:linear-gradient(100deg,#C9952A,#F7D77E 30%,#FFF1C4 45%,#E4B43F 62%,#F7D77E 85%);-webkit-background-clip:text;color:transparent}
.rule{position:absolute;left:90px;right:90px;bottom:70px;height:2px;background:linear-gradient(90deg,transparent,#E4B43F,#F7D77E,#E4B43F,transparent);box-shadow:0 0 14px rgba(247,215,126,.7)}
</style></head><body>
<div class="h" style="width:760px;height:760px;right:-200px;top:-250px"></div>
<div class="h" style="width:420px;height:420px;left:-160px;bottom:-200px;opacity:.7"></div>
<div style="position:absolute;left:90px;top:90px;display:flex;align-items:center;gap:22px">${svg.replace('<svg ', '<svg width="96" height="96" ')}
<div><div style="font-family:Prata;font-size:44px">SuperSoul</div><div style="letter-spacing:.42em;font-size:15px;font-weight:600;color:#E4B43F;margin-top:6px">FOUNDATION</div></div></div>
<div style="position:absolute;left:90px;top:250px;font-family:Prata;font-size:76px;line-height:1.05">Restoring hope.<br><span class="g">Rebuilding lives.</span></div>
<div style="position:absolute;left:92px;bottom:96px;font-size:22px;letter-spacing:.24em;color:#E4B43F;font-weight:600">HOPE • DIGNITY • EMPOWERMENT · TORONTO</div>
<div class="rule"></div></body></html>`);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(root, 'public/social/supersoul-share.jpg'), type: 'jpeg', quality: 86 });
await browser.close();
console.log('brand assets written');
