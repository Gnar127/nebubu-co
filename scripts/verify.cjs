const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright-core');
const base = process.argv[2] || 'http://127.0.0.1:8765';
const output = path.join(__dirname, '..', '.verification');
fs.mkdirSync(output, { recursive: true });

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PORTFOLIO_BROWSER || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: true
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const errors = [], failedLocal = [], checks = [];
  const check = (name, value) => { assert.ok(value, name); checks.push(name); };
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => {
    if (r.url().startsWith(base) && r.status() >= 400) failedLocal.push(`${r.status()} ${r.url()}`);
  });

  try {
    // 1. Pure Nebubu 64-species universe (HTTP /)
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const rootTitle = await page.title();
    check('Root title starts with NEBUBU', rootTitle.startsWith('NEBUBU'));
    const mainText = await page.locator('main').innerText();
    check('Root main excludes gnar127 portfolio works', !mainText.includes('自由都市') && !mainText.includes('小鸭漫游记') && !mainText.includes('WORKS 07'));
    check('Understated gnar127 link exists in footer', await page.locator('footer a.footer-credit[href="gnar127/index.html"]').count() === 1);

    check('All 64 species cells rendered', await page.locator('#indexGrid .cell').count() === 64);
    check('Zero locked species placeholders', await page.locator('.cell-locked, .stage-locked, .dossier-locked').count() === 0);
    check('Filter bar is sticky', await page.locator('.filter-bar').evaluate(el => getComputedStyle(el).position === 'sticky'));
    check('Cells show surfaceRole line', await page.locator('#indexGrid .cell .cell-role').count() === 64);
    check('Live products show LIVE badge on cells', await page.locator('#indexGrid .cell .cell-live-badge').count() === 2);

    await page.locator('[data-track="minigame"]').click();
    check('Track filter minigame: 48', await page.locator('#indexGrid .cell').count() === 48);
    await page.locator('[data-track="miniprogram"]').click();
    check('Track filter miniprogram: 16', await page.locator('#indexGrid .cell').count() === 16);
    await page.locator('[data-track="all"]').click();
    check('Track filter all: 64', await page.locator('#indexGrid .cell').count() === 64);

    await page.locator('[data-tribe="cosmos"]').click();
    check('Tribe filter cosmos: 8', await page.locator('#indexGrid .cell').count() === 8);
    await page.locator('[data-tribe="all"]').click();
    check('Tribe filter all: 64', await page.locator('#indexGrid .cell').count() === 64);

    await page.locator('#speciesSearch').fill('青花卜卜');
    check('Search 青花卜卜 matches 1 species', await page.locator('#indexGrid .cell').count() === 1);
    check('Search 青花卜卜 matches nbb-10-porcelain', (await page.locator('#indexGrid .cell').first().getAttribute('data-species-id')) === 'nbb-10-porcelain');
    await page.locator('#speciesSearch').fill('');
    check('Clearing search restores 64 species', await page.locator('#indexGrid .cell').count() === 64);

    await page.locator('#stageNextBtn').click();
    check('Stage next advances counter', (await page.locator('#stageCounter').innerText()).trim() === '02 / 64');

    // Dossier + hash deep-link + sibling strip
    await page.locator('#indexGrid .cell').first().click();
    await page.locator('#dossier.is-open').waitFor({ state: 'visible' });
    check('Dossier opens on cell click', await page.locator('#dossier.is-open').count() === 1);
    check('Dossier syncs URL hash to #nbb-01-astro', await page.evaluate(() => location.hash === '#nbb-01-astro'));
    check('Dossier renders 8 same-tribe siblings', await page.locator('#dossierSiblingStrip .sibling-chip').count() === 8);

    await page.locator('#dossierSiblingStrip .sibling-chip').nth(1).click();
    check('Clicking sibling chip switches Dossier & hash', await page.evaluate(() => location.hash === '#nbb-02-racer'));
    await page.screenshot({ path: path.join(output, 'nebubu-dossier.png') });

    await page.locator('#dossierCloseBtn').click();
    check('Dossier closes cleanly & clears hash', (await page.locator('#dossier.is-open').count() === 0) && (await page.evaluate(() => location.hash === '')));

    // Direct URL hash deep-link load
    await page.goto(base + '/#nbb-51-box', { waitUntil: 'networkidle' });
    check('Direct #nbb-51-box opens Dossier for 51', (await page.locator('#dossier.is-open').count() === 1) && (await page.locator('#dossierTitle').innerText()).includes('纸箱宅猫卜卜'));
    await page.locator('#dossierCloseBtn').click();

    // Daily Companion Fortune modal
    await page.locator('#topShuffleBtn').click();
    await page.locator('#fortuneModal.is-open').waitFor({ state: 'visible' });
    const firstFortuneName = await page.locator('#fortuneName').innerText();
    check('Fortune modal opens with species name and omen', firstFortuneName.length > 0 && (await page.locator('#fortuneOmen').innerText()).includes('宜'));
    await page.screenshot({ path: path.join(output, 'nebubu-fortune.png') });
    await page.locator('#fortuneRedrawBtn').click();
    check('Fortune redraw switches to another species', (await page.locator('#fortuneName').innerText()) !== firstFortuneName);
    await page.locator('#fortuneCloseBtn').click();
    check('Fortune modal closes cleanly', await page.locator('#fortuneModal.is-open').count() === 0);

    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.locator('img[loading="lazy"]').evaluateAll(images => images.forEach(i => i.loading = 'eager'));
      await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
      check(`Root no horizontal overflow at ${width}px`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      check(`Root all images load at ${width}px`, await page.evaluate(() => [...document.images].every(i => i.naturalWidth > 0)));
      if (width === 390) {
        check('Mobile tribe tabs show right scroll fade hint', await page.locator('#tribeScrollWrap.has-right-fade').count() === 1);
      }
      if (width === 390 || width === 1440) {
        await page.screenshot({ path: path.join(output, `nebubu-${width === 390 ? 'mobile' : 'desktop'}.png`), fullPage: true });
      }
    }

    // 2. Standalone gnar127 developer portfolio (HTTP /gnar127/)
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(base + '/gnar127/', { waitUntil: 'networkidle' });
    check('gnar127 Seven project entries', await page.locator('article').count() === 7);
    check('gnar127 One featured project', await page.locator('.featured').count() === 1);
    check('gnar127 Original nebubu video retained', await page.locator('#nebubu-film source').getAttribute('src') === '../assets/nebubu-promo.mp4');
    check('gnar127 links back to Nebubu universe', await page.locator('a[href="../index.html"]').count() >= 1);

    for (const [filter, number] of [['tools', 3], ['play', 3], ['dev', 1], ['all', 7]]) {
      await page.locator(`[data-filter="${filter}"]`).click();
      check(`gnar127 Filter ${filter}: ${number} entries`, await page.locator('article').count() === number);
      check(`gnar127 Filter ${filter}: pressed state`, await page.locator(`[data-filter="${filter}"]`).getAttribute('aria-pressed') === 'true');
    }

    for (const selector of ['[data-play="city-runner"]', '#nebubu-film']) {
      if (selector.includes('data-play')) await page.locator(selector).click();
      else await page.locator(selector).evaluate(v => v.play());
      const video = selector.includes('data-play') ? page.locator('#media-city-runner video') : page.locator(selector);
      await video.evaluate(v => new Promise((resolve, reject) => {
        if (v.readyState >= 2) return resolve();
        v.addEventListener('loadeddata', resolve, { once: true });
        v.addEventListener('error', reject, { once: true });
      }));
      check(`gnar127 Video plays: ${selector}`, await video.evaluate(v => !v.paused && v.duration > 0));
    }
    check('gnar127 Starting nebubu pauses City Runner', await page.locator('#media-city-runner video').evaluate(v => v.paused));

    await page.locator('[data-play="lifesimu"]').click();
    const film = page.frameLocator('#film-lifesimu iframe');
    await film.locator('#start').waitFor({ state: 'visible' });
    await film.locator('#start').click();
    await page.waitForTimeout(1200);
    check('gnar127 LifeSimu film starts and advances', await film.locator('#seek').inputValue() > 0);
    check('gnar127 LifeSimu uses bundled artwork', await film.locator('.error').isHidden());
    check('gnar127 Starting LifeSimu pauses nebubu', await page.locator('#nebubu-film').evaluate(v => v.paused));
    await page.locator('.film-close').click();
    check('gnar127 Film closes and unloads', await page.locator('#film-lifesimu').count() === 0);
    check('gnar127 Film returns focus to trigger', await page.locator('[data-play="lifesimu"]').evaluate(b => b === document.activeElement));

    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.locator('img[loading="lazy"]').evaluateAll(images => images.forEach(i => i.loading = 'eager'));
      await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
      check(`gnar127 No horizontal overflow at ${width}px`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      check(`gnar127 Images load at ${width}px`, await page.evaluate(() => [...document.images].every(i => i.naturalWidth > 0)));
    }
    check('gnar127 No empty project destination links', await page.locator('.project-actions a[href="#"], .project-actions a:not([href])').count() === 0);

    // 3. Diary (HTTP /diary/)
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(base + '/diary/', { waitUntil: 'networkidle' });
    check('Diary route preserved', (await page.title()).includes('Diary'));
    await page.locator('a[href="../index.html"]').first().click();
    check('Diary returns to NEBUBU', (await page.title()).startsWith('NEBUBU'));

    // 4. Direct local file:// protocol verification
    const fileIndexUrl = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;
    await page.goto(fileIndexUrl);
    await page.locator('img[loading="lazy"]').evaluateAll(images => images.forEach(i => i.loading = 'eager'));
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
    check('file:// renders all 64 species', await page.locator('#indexGrid .cell').count() === 64);

    await page.locator('footer a.footer-credit').click();
    await page.waitForSelector('article');
    check('file:// clicking gnar127 link loads 7 portfolio projects', await page.locator('article').count() === 7);

    await page.locator('a[href="../index.html"]').first().click();
    await page.waitForSelector('#indexGrid .cell');
    check('file:// returning from gnar127 restores 64 species', await page.locator('#indexGrid .cell').count() === 64);

    await page.locator('footer a[href="diary/index.html"]').click();
    check('file:// clicking diary link loads Diary page', (await page.title()).includes('Diary'));
    await page.locator('a[href="../index.html"]').first().click();
    check('file:// returning from Diary restores NEBUBU', (await page.title()).startsWith('NEBUBU'));

    check('No local HTTP errors', failedLocal.length === 0);
    check('No browser runtime or console errors', errors.length === 0);
    const report = { checks: checks.length, passed: checks, errors, failedLocal };
    fs.writeFileSync(path.join(output, 'report.json'), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
