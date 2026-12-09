import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const root = process.cwd();
const previewUrl = 'http://127.0.0.1:5190';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForJson(url, attempts = 60) {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
    } catch {
      // Chrome is still starting.
    }
    await delay(150);
  }
  throw new Error(`Chrome DevTools did not become ready at ${url}`);
}

async function waitForHttp(url, attempts = 100) {
  for (let index = 0; index < attempts; index += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Vite is still starting.
    }
    await delay(150);
  }
  throw new Error(`Preview server did not become ready at ${url}`);
}

async function runViewport({ name, width, height, port, mobile }) {
  const profile = path.join(os.tmpdir(), `quay-chrome-cdp-${name}-${process.pid}`);
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--disable-gpu',
    '--disable-extensions',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-default-apps',
    '--disable-sync',
    '--no-default-browser-check',
    '--no-first-run',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    `--window-size=${width},${height}`,
    'about:blank',
  ], { stdio: 'ignore', windowsHide: true });

  let socket;
  try {
    await waitForJson(`http://127.0.0.1:${port}/json/version`);
    const target = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
      method: 'PUT',
    }).then((response) => response.json());

    socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      socket.addEventListener('open', resolve, { once: true });
      socket.addEventListener('error', reject, { once: true });
    });

    let messageId = 0;
    const pending = new Map();
    const consoleErrors = [];
    socket.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        const { resolve, reject } = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
        return;
      }
      if (message.method === 'Runtime.exceptionThrown') {
        consoleErrors.push(message.params.exceptionDetails.text || 'Runtime exception');
      }
      if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
        consoleErrors.push(message.params.entry.text);
      }
      if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
        consoleErrors.push(message.params.args.map((arg) => arg.value || arg.description).join(' '));
      }
    });

    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++messageId;
      pending.set(id, {
        resolve,
        reject: (error) => reject(new Error(`${method}: ${error.message}`)),
      });
      socket.send(JSON.stringify({ id, method, params }));
    });

    await Promise.all([
      send('Page.enable'),
      send('Runtime.enable'),
      send('Log.enable'),
      send('Network.enable'),
    ]);
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile,
      screenWidth: width,
      screenHeight: height,
    });
    if (mobile) {
      await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
      await send('Network.setUserAgentOverride', {
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
      });
    }

    await send('Page.navigate', { url: previewUrl });
    const evaluate = async (expression) => {
      const result = await send('Runtime.evaluate', {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (result.exceptionDetails) {
        throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
      }
      return result.result.value;
    };

    for (let attempt = 0; attempt < 50; attempt += 1) {
      if (await evaluate("Boolean(document.querySelector('h1') && !document.querySelector('.experience-loader'))")) break;
      if (attempt === 49) throw new Error(`Website did not render at ${name}`);
      await delay(300);
    }
    await evaluate('Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))])');
    await delay(700);

    const screenshot = async (filename) => {
      const result = await send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: false,
        fromSurface: true,
      });
      await writeFile(path.join(root, filename), Buffer.from(result.data, 'base64'));
    };

    const baseMetrics = await evaluate(`(() => ({
      title: document.title,
      language: document.documentElement.lang,
      h1: document.querySelector('h1')?.innerText,
      sections: [...document.querySelectorAll('main section')].map((section) => section.id || section.className),
      images: [...document.images].map((image) => ({ src: image.getAttribute('src'), complete: image.complete, width: image.naturalWidth })),
      horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      viewport: { width: innerWidth, height: innerHeight },
      loaderVisible: Boolean(document.querySelector('.experience-loader')),
      webglCanvases: document.querySelectorAll('canvas').length,
      performance: (() => {
        const navigation = performance.getEntriesByType('navigation')[0];
        const fcp = performance.getEntriesByName('first-contentful-paint')[0];
        return {
          domContentLoadedMs: navigation ? Math.round(navigation.domContentLoadedEventEnd) : null,
          loadEventMs: navigation ? Math.round(navigation.loadEventEnd) : null,
          firstContentfulPaintMs: fcp ? Math.round(fcp.startTime) : null
        };
      })()
    }))()`);
    await screenshot(`qa-${name}-hero.png`);

    const interaction = {};
    const expectedColours = ['rgb(22, 0, 255)', 'rgb(245, 245, 247)', 'rgb(8, 8, 8)', 'rgb(8, 0, 184)'];
    const sections = {
      intro: '.brand-intro',
      collection: '#collection',
      story: '#story',
      footer: '.cinematic-footer',
    };

    if (mobile) {
      await evaluate(`(() => {
        document.querySelector('.menu-toggle')?.click();
      })()`);
      await delay(850);
      interaction.menuOpened = await evaluate(`document.querySelector('.mobile-nav')?.classList.contains('is-open')`);
      await screenshot(`qa-${name}-menu.png`);
      await evaluate(`document.querySelector('.menu-toggle')?.click()`);
      await delay(350);
    }

    const sceneColours = [];
    for (let index = 0; index < expectedColours.length; index += 1) {
      const selector = mobile ? `.mobile-product-scene:nth-child(${index + 1})` : '.showcase-stage';
      await evaluate(mobile
        ? `document.querySelector('${selector}').scrollIntoView({ behavior: 'instant' })`
        : `document.querySelectorAll('.scene-progress button')[${index}].click()`);
      await delay(mobile ? 350 : 1100);
      const readColour = `getComputedStyle(document.querySelector('${selector}')).backgroundColor`;
      let colour = await evaluate(readColour);
      for (let attempt = 0; colour !== expectedColours[index] && attempt < 25; attempt += 1) {
        await delay(100);
        colour = await evaluate(readColour);
      }
      if (colour !== expectedColours[index]) throw new Error(`${name} scene ${index + 1}: expected ${expectedColours[index]}, got ${colour}`);
      sceneColours.push(colour);
      if (!mobile || index === 1) await screenshot(`qa-${name}-scene-${index + 1}.png`);
      if (!mobile && index === 2) await screenshot('qa-desktop-showcase.png');
    }
    interaction.sceneColours = sceneColours;
    if (!mobile) {
      await evaluate(`document.querySelectorAll('.scene-progress button')[1].click()`);
      await delay(1800);
      interaction.reverseScene = await evaluate(`document.querySelector('.product-scene.is-active h2')?.textContent`);
      if (interaction.reverseScene !== 'Lai Cloud') throw new Error('Reverse scene navigation did not reach Lai Cloud');
    }

    for (const [section, selector] of Object.entries(sections)) {
      await evaluate(`document.querySelector('${selector}').scrollIntoView({ behavior: 'instant' })`);
      await delay(350);
      await screenshot(`qa-${name}-${section}.png`);
    }
    await evaluate(`document.querySelector('#collection').scrollIntoView({ behavior: 'instant' })`);
    await evaluate(`(() => {
      document.querySelector('[data-product="lai-cloud"] .collection-card-bottom button')?.click();
    })()`);
    await delay(350);
    interaction.modalOpened = await evaluate(`Boolean(document.querySelector('[role="dialog"]'))`);
    interaction.modalTitle = await evaluate(`document.querySelector('[role="dialog"] h2')?.innerText`);
    await screenshot(`qa-${name}-modal.png`);
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' });
    await delay(250);
    interaction.modalClosedWithEscape = await evaluate(`!document.querySelector('[role="dialog"]')`);

    return { name, baseMetrics, interaction, consoleErrors: [...new Set(consoleErrors)] };
  } finally {
    try { socket?.close(); } catch {}
    chrome.kill();
  }
}

const vite = spawn(process.execPath, [
  path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'),
  'preview',
  '--host', '127.0.0.1',
  '--port', '5190',
  '--strictPort',
], { cwd: root, stdio: 'ignore', windowsHide: true });

try {
  await waitForHttp(previewUrl);
  const results = [];
  for (const viewport of [
    { name: 'desktop', width: 1440, height: 900, port: 9222, mobile: false },
    { name: 'mobile', width: 390, height: 844, port: 9223, mobile: true },
  ]) {
    results.push(await runViewport(viewport));
  }
  await writeFile(path.join(root, 'qa-browser-report.json'), `${JSON.stringify(results, null, 2)}\n`);
  console.log(JSON.stringify(results, null, 2));
} finally {
  vite.kill();
}
