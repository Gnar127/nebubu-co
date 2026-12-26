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
    args: ['--enable-unsafe-swiftshader'],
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
    // 1. Pure Nebubu 2.5D 64-species storytelling universe (HTTP /story.html)
    await page.goto(base + '/story.html', { waitUntil: 'networkidle' });

    // Verify genuine 2.5D multiplane parallax displacement before enabling reducedMotion
    const pStart = await page.evaluate(() => ({
      bg: getComputedStyle(document.querySelector('#ch-arrival [data-depth="bg"]')).transform,
      mid: getComputedStyle(document.querySelector('#ch-arrival [data-depth="mid"]')).transform,
      hero: getComputedStyle(document.querySelector('#ch-arrival [data-depth="cast-hero"]')).transform,
      fg: getComputedStyle(document.querySelector('#ch-arrival [data-depth="fg"]')).transform
    }));
    await page.evaluate(() => window.scrollTo({ top: 420, behavior: 'instant' }));
    await page.waitForTimeout(180);
    const pEnd = await page.evaluate(() => ({
      bg: getComputedStyle(document.querySelector('#ch-arrival [data-depth="bg"]')).transform,
      mid: getComputedStyle(document.querySelector('#ch-arrival [data-depth="mid"]')).transform,
      hero: getComputedStyle(document.querySelector('#ch-arrival [data-depth="cast-hero"]')).transform,
      fg: getComputedStyle(document.querySelector('#ch-arrival [data-depth="fg"]')).transform
    }));
    check('2.5D multiplane layers shift at distinct speeds on scroll',
      pStart.bg !== pEnd.bg && pStart.mid !== pEnd.mid && pStart.hero !== pEnd.hero && pStart.fg !== pEnd.fg &&
      pEnd.bg !== pEnd.mid && pEnd.mid !== pEnd.hero && pEnd.hero !== pEnd.fg);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.emulateMedia({ reducedMotion: 'reduce' });

    const rootTitle = await page.title();
    check('Root title starts with NEBUBU', rootTitle.startsWith('NEBUBU'));
    check('Root stays at the character lineup on arrival', await page.evaluate(() => scrollY === 0));
    check('2.5D storytelling world has 6 chapters', await page.locator('section.chapter[data-chapter]').count() === 6);
    const heroImages = page.locator('#ch-arrival .hero-lineup img');
    check('Character lineup has three images', await heroImages.count() === 3);
    check('All three character images load', await heroImages.evaluateAll(images => images.every(i => i.complete && i.naturalWidth > 0)));
    const promo = page.locator('#heroFilmVideo');
    check('Promo loads on demand', await promo.evaluate(video => video.paused && video.readyState === 0));
    await page.locator('#heroFilmOpen').click();
    await page.locator('#heroFilmDialog[open]').waitFor();
    await page.waitForFunction(() => document.getElementById('heroFilmVideo').currentTime > 0);
    await page.keyboard.press('Escape');
    await page.locator('#heroFilmDialog[open]').waitFor({ state: 'hidden' });
    await page.waitForFunction(() => document.getElementById('heroFilmVideo').paused);
    check('Promo opens, plays and pauses on close', await promo.evaluate(video => video.currentTime > 0 && video.paused));
    const mainText = await page.locator('main').innerText();
    check('Root main excludes gnar127 portfolio works', !mainText.includes('自由都市') && !mainText.includes('小鸭漫游记') && !mainText.includes('WORKS 07'));
    check('Understated gnar127 link exists in footer', await page.locator('footer a.footer-credit[href="gnar127/index.html"]').count() === 1);
    check('Story chapters showcase all 3 playable mini-games', await page.locator('main .arcade-card').count() === 3);

    // Open full-screen 64-Species Codex drawer
    await page.locator('#navCodexBtn').click();
    await page.locator('#codexDrawer.is-open').waitFor({ state: 'visible' });
    check('All 64 species cells rendered', await page.locator('#indexGrid .cell').count() === 64);
    check('Zero locked species placeholders', await page.locator('.cell-locked, .stage-locked, .dossier-locked').count() === 0);
    check('Filter bar is sticky', await page.locator('.filter-bar').evaluate(el => getComputedStyle(el).position === 'sticky'));
    check('Cells show surfaceRole line', await page.locator('#indexGrid .cell .cell-role').count() === 64);
    check('Live products and playable games show badge on cells (5)', await page.locator('#indexGrid .cell .cell-live-badge').count() === 5);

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

    // Dossier + hash deep-link + sibling strip from Codex cell click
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
    await page.locator('#codexCloseBtn').click();
    check('Codex drawer closes cleanly', await page.locator('#codexDrawer.is-open').count() === 0);

    // Chapter 05 Stage interaction
    await page.locator('#stageNextBtn').click();
    check('Stage next advances counter', (await page.locator('#stageCounter').innerText()).trim() === '02 / 64');

    // Direct URL hash deep-link load (#nbb-51-box & #quiz)
    await page.goto(base + '/story.html#nbb-51-box', { waitUntil: 'networkidle' });
    check('Direct #nbb-51-box opens Dossier for 51', (await page.locator('#dossier.is-open').count() === 1) && (await page.locator('#dossierTitle').innerText()).includes('纸箱宅猫卜卜'));
    await page.locator('#dossierCloseBtn').click();

    await page.goto(base + '/story.html#quiz', { waitUntil: 'networkidle' });
    check('Direct #quiz opens Soul-Match Quiz modal', await page.locator('#quizModal.is-open').count() === 1);
    await page.locator('#quizCloseBtn').click();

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
      await page.waitForFunction(() => [...document.querySelectorAll('img[src]')].every(i => i.complete && i.naturalWidth > 0));
      check(`Root no horizontal overflow at ${width}px`, await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      check(`Root all images load at ${width}px`, await page.evaluate(() => [...document.querySelectorAll('img[src]')].every(i => i.naturalWidth > 0)));
      if (width === 390) {
        await page.locator('#mobileCodexBtn').click();
        await page.locator('#codexDrawer.is-open').waitFor({ state: 'visible' });
        await page.waitForTimeout(180);
        check('Mobile tribe tabs show right scroll fade hint', await page.locator('#tribeScrollWrap.has-right-fade').count() === 1);
        await page.locator('#codexCloseBtn').click();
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

    // 4. Mini-games Arcade Hub & 3 Playable Nebubu Mini-Games (HTTP)
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(base + '/games/index.html', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
    check('Arcade hub renders 3 playable game cards', await page.locator('.game-card').count() === 3);
    check('Arcade hub no overflow at 1440px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: path.join(output, 'games-hub.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    check('Arcade hub no overflow at 390px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    // 4a. Game 1: Astro Star-Hop
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.goto(base + '/games/astro-hop/index.html', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
    check('Astro Star-Hop start overlay visible', await page.locator('#startOverlay').isVisible());
    await page.locator('#startBtn').click();
    await page.waitForTimeout(350);
    check('Astro Star-Hop starts and hides overlay', await page.locator('#startOverlay').isHidden());
    await page.keyboard.press('Space');
    await page.waitForTimeout(450);
    const astroPixels = await page.evaluate(() => {
      const c = document.getElementById('gameCanvas');
      const d = c.getContext('2d').getImageData(0, 0, Math.min(c.width, 64), Math.min(c.height, 64)).data;
      return d.some((v, idx) => idx % 4 !== 3 && v > 15);
    });
    check('Astro Star-Hop canvas renders scene', astroPixels);
    check('Astro Star-Hop no overflow at 1440px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: path.join(output, 'game-astro.png') });
    await page.setViewportSize({ width: 390, height: 844 });
    check('Astro Star-Hop no overflow at 390px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    // 4b. Game 2: Berry Sweet Match
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.goto(base + '/games/berry-match/index.html', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
    check('Berry Match start overlay visible', await page.locator('#startOverlay').isVisible());
    await page.locator('#startBtn').click();
    await page.waitForTimeout(650);
    check('Berry Match starts and hides overlay', await page.locator('#startOverlay').isHidden());
    check('Berry Match renders order goals', await page.locator('#orderGoals .goal-pill').count() >= 2);
    await page.locator('#hintBtn').click();
    await page.waitForTimeout(250);
    const berryPixels = await page.evaluate(() => {
      const c = document.getElementById('boardCanvas');
      const d = c.getContext('2d').getImageData(Math.floor(c.width / 2) - 20, Math.floor(c.height / 2) - 20, 40, 40).data;
      return d.some((v, idx) => idx % 4 !== 3 && v > 30);
    });
    check('Berry Match canvas renders 7x7 desserts', berryPixels);
    check('Berry Match no overflow at 1440px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: path.join(output, 'game-berry.png') });
    await page.setViewportSize({ width: 390, height: 844 });
    check('Berry Match no overflow at 390px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    // 4c. Game 3: Spin Star Beat
    await page.setViewportSize({ width: 1440, height: 960 });
    await page.goto(base + '/games/vinyl-beat/index.html', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
    check('Vinyl Beat start overlay visible', await page.locator('#startOverlay').isVisible());
    await page.locator('.tempo-btn[data-mode="hyper"]').click();
    check('Vinyl Beat tempo toggle updates pressed state', await page.locator('.tempo-btn[data-mode="hyper"]').getAttribute('aria-pressed') === 'true');
    await page.locator('.tempo-btn[data-mode="drop"]').click();
    await page.locator('#startBtn').click();
    await page.waitForTimeout(950);
    check('Vinyl Beat starts and hides overlay', await page.locator('#startOverlay').isHidden());
    await page.keyboard.press('KeyD');
    await page.keyboard.press('KeyJ');
    await page.waitForTimeout(300);
    const vinylProg = await page.evaluate(() => parseFloat(document.getElementById('progressFill').style.width || '0'));
    check('Vinyl Beat song clock and progress advance', vinylProg > 0);
    check('Vinyl Beat no overflow at 1440px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: path.join(output, 'game-vinyl.png') });
    await page.setViewportSize({ width: 390, height: 844 });
    check('Vinyl Beat no overflow at 390px', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    // 5. Direct local file:// protocol verification
    await page.setViewportSize({ width: 1440, height: 1000 });
    const fileIndexUrl = pathToFileURL(path.resolve(__dirname, '..', 'story.html')).href;
    await page.goto(fileIndexUrl);
    await page.locator('img[loading="lazy"]').evaluateAll(images => images.forEach(i => i.loading = 'eager'));
    await page.waitForFunction(() => [...document.querySelectorAll('img[src]')].every(i => i.complete && i.naturalWidth > 0));
    check('file:// renders all 64 species', await page.locator('#indexGrid .cell').count() === 64);

    await page.locator('main .arcade-card').first().click();
    await page.waitForSelector('#startBtn');
    check('file:// launching Astro Star-Hop from homepage works', (await page.title()).includes('星轨跃迁'));
    await page.locator('.arcade-switcher a[href="../berry-match/index.html"]').click();
    await page.waitForSelector('#boardCanvas');
    check('file:// switching to Berry Sweet Match works', (await page.title()).includes('星光蛋糕屋'));
    await page.locator('.arcade-switcher a[href="../vinyl-beat/index.html"]').click();
    await page.waitForSelector('#beatCanvas');
    check('file:// switching to Spin Star Beat works', (await page.title()).includes('星光打碟'));
    await page.locator('.back-pill').click();
    await page.waitForSelector('#home');
    await page.waitForFunction(() => window.NEBUBU_DATA?.species?.length === 64);
    check('file:// returning from mini-game restores homepage', await page.locator('#arcade').count() === 1);

    await page.locator('footer a.footer-credit').click();
    await page.waitForSelector('article');
    check('file:// clicking gnar127 link loads 7 portfolio projects', await page.locator('article').count() === 7);

    await page.locator('a[href="../index.html"]').first().click();
    await page.waitForSelector('#home');
    await page.waitForFunction(() => window.NEBUBU_DATA?.species?.length === 64);
    check('file:// returning from gnar127 restores 64 species', await page.evaluate(() => window.NEBUBU_DATA.species.length === 64));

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
