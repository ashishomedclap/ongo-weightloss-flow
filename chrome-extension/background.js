const DEFAULT_SERVER_URL = 'http://localhost:4173';

function extractPageData() {
  const styles = [];
  const stylesheetLinks = [];
  const cssVariables = {};
  const fontFaces = [];

  for (const sheet of Array.from(document.styleSheets)) {
    if (sheet.href) {
      stylesheetLinks.push(sheet.href);
    }
    try {
      const rules = Array.from(sheet.cssRules || []);
      const ruleTexts = [];
      for (const r of rules) {
        ruleTexts.push(r.cssText);
        if (r.type === CSSRule.FONT_FACE_RULE) {
          fontFaces.push({
            fontFamily: r.style.getPropertyValue('font-family'),
            fontWeight: r.style.getPropertyValue('font-weight'),
            fontStyle: r.style.getPropertyValue('font-style'),
            src: r.style.getPropertyValue('src')
          });
        } else if (r.selectorText && (r.selectorText.includes(':root') || r.selectorText === 'html' || r.selectorText === 'body')) {
          for (let i = 0; i < r.style.length; i++) {
            const prop = r.style[i];
            if (prop.startsWith('--')) {
              cssVariables[prop] = r.style.getPropertyValue(prop).trim();
            }
          }
        }
      }
      if (ruleTexts.length > 0) {
        styles.push(`/* Source: ${sheet.href || 'inline <style>'} */\n${ruleTexts.join('\n')}`);
      }
    } catch {
      // Cross-origin stylesheet; URL is already recorded in stylesheetLinks
    }
  }

  // Also resolve computed values for all discovered CSS variables on :root
  const rootComputed = window.getComputedStyle(document.documentElement);
  const resolvedCssVariables = {};
  for (const prop of Object.keys(cssVariables)) {
    resolvedCssVariables[prop] = rootComputed.getPropertyValue(prop).trim() || cssVariables[prop];
  }

  const loadedFonts = [];
  if (document.fonts) {
    for (const f of document.fonts) {
      if (f.status === 'loaded') {
        loadedFonts.push({ family: f.family, weight: f.weight, style: f.style });
      }
    }
  }

  // Extract top color swatches & radii from visible elements
  const colorCounts = new Map();
  const radiusSet = new Set();
  for (const el of Array.from(document.querySelectorAll('body, header, main, section, button, a, input, div')).slice(0, 200)) {
    const cs = window.getComputedStyle(el);
    for (const c of [cs.backgroundColor, cs.color, cs.borderColor]) {
      if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') {
        colorCounts.set(c, (colorCounts.get(c) || 0) + 1);
      }
    }
    if (cs.borderRadius && cs.borderRadius !== '0px') {
      radiusSet.add(cs.borderRadius);
    }
  }
  const palette = Array.from(colorCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([color, count]) => ({ color, count }));

  const images = Array.from(document.querySelectorAll('img')).map((img) => ({
    src: img.currentSrc || img.src || '',
    alt: img.alt || '',
    width: img.naturalWidth,
    height: img.naturalHeight
  })).filter((i) => i.src);

  const svgs = Array.from(document.querySelectorAll('svg'))
    .slice(0, 30)
    .map((svg) => svg.outerHTML);

  const bodyStyle = window.getComputedStyle(document.body);
  const headings = Array.from(document.querySelectorAll('h1, h2, h3'))
    .slice(0, 10)
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      text: (el.innerText || '').trim().slice(0, 200),
      fontFamily: window.getComputedStyle(el).fontFamily,
      fontSize: window.getComputedStyle(el).fontSize,
      fontWeight: window.getComputedStyle(el).fontWeight,
      lineHeight: window.getComputedStyle(el).lineHeight,
      color: window.getComputedStyle(el).color
    }));

  const buttons = Array.from(document.querySelectorAll('button, a[role="button"], input[type="submit"]'))
    .slice(0, 15)
    .map((el) => ({
      text: (el.innerText || el.value || '').trim().slice(0, 100),
      background: window.getComputedStyle(el).backgroundColor,
      color: window.getComputedStyle(el).color,
      borderRadius: window.getComputedStyle(el).borderRadius,
      fontSize: window.getComputedStyle(el).fontSize,
      fontWeight: window.getComputedStyle(el).fontWeight
    }));

  return {
    url: window.location.href,
    title: document.title,
    capturedAt: new Date().toISOString(),
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      devicePixelRatio: window.devicePixelRatio || 1
    },
    tokens: {
      bodyFontFamily: bodyStyle.fontFamily,
      bodyBackground: bodyStyle.backgroundColor,
      bodyColor: bodyStyle.color,
      cssVariables: resolvedCssVariables,
      fontFaces: fontFaces.slice(0, 25),
      loadedFonts,
      palette,
      radii: Array.from(radiusSet).slice(0, 15),
      headings,
      buttons
    },
    stylesheetLinks,
    css: styles.join('\n\n'),
    html: document.documentElement.outerHTML,
    assets: {
      images,
      svgCount: document.querySelectorAll('svg').length,
      svgs
    }
  };
}

function getScrollMetrics() {
  const docHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body?.scrollHeight || 0
  );
  const innerHeight = window.innerHeight;
  let scrollTarget = 'window';
  let targetScrollHeight = docHeight;
  let targetViewportHeight = innerHeight;
  let origScrollTop = window.scrollY;

  // Detect inner scrollable container if window itself isn't scrolling
  if (docHeight <= innerHeight + 2) {
    let bestEl = null;
    let bestDiff = 0;
    for (const el of Array.from(document.querySelectorAll('main, section, div'))) {
      const style = window.getComputedStyle(el);
      if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
        const diff = el.scrollHeight - el.clientHeight;
        if (diff > 20 && el.clientHeight >= innerHeight * 0.45 && diff > bestDiff) {
          bestDiff = diff;
          bestEl = el;
        }
      }
    }
    if (bestEl) {
      bestEl.setAttribute('data-ag-scroll-target', '1');
      scrollTarget = 'container';
      targetScrollHeight = bestEl.scrollHeight;
      targetViewportHeight = bestEl.clientHeight;
      origScrollTop = bestEl.scrollTop;
    }
  }

  return {
    scrollX: window.scrollX,
    scrollY: origScrollTop,
    innerWidth: window.innerWidth,
    innerHeight,
    scrollTarget,
    scrollWidth: Math.max(document.documentElement.scrollWidth, document.body?.scrollWidth || 0),
    scrollHeight: targetScrollHeight,
    viewportHeight: targetViewportHeight,
    dpr: window.devicePixelRatio || 1
  };
}

function setCaptureScrollState(y, hideScrollbar, scrollTarget) {
  let styleEl = document.getElementById('__ag_capture_scrollbar_hide');
  if (hideScrollbar && !styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = '__ag_capture_scrollbar_hide';
    styleEl.textContent = '* { scrollbar-width: none !important; } *::-webkit-scrollbar { display: none !important; }';
    document.head.appendChild(styleEl);
  } else if (!hideScrollbar && styleEl) {
    styleEl.remove();
  }

  if (scrollTarget === 'container') {
    const el = document.querySelector('[data-ag-scroll-target="1"]');
    if (el) el.scrollTop = y;
  } else {
    window.scrollTo({ top: y, left: 0, behavior: 'instant' });
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function blobToDataUrl(blob) {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return `data:image/png;base64,${btoa(binary)}`;
}

async function captureFullPageScreenshot(tab) {
  const metricsRes = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: getScrollMetrics
  });
  const metrics = metricsRes?.[0]?.result;
  if (!metrics) {
    return chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' });
  }

  const { scrollX, scrollY, innerHeight, scrollHeight, viewportHeight, scrollTarget } = metrics;
  const stepHeight = viewportHeight || innerHeight;
  if (scrollHeight <= stepHeight + 2) {
    return chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' });
  }

  const positions = [];
  for (let y = 0; y < scrollHeight; y += stepHeight) {
    positions.push(Math.min(y, Math.max(0, scrollHeight - stepHeight)));
  }
  const uniquePositions = [...new Set(positions)];

  const slices = [];
  try {
    for (let i = 0; i < uniquePositions.length; i++) {
      const targetY = uniquePositions[i];
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: setCaptureScrollState,
        args: [targetY, true, scrollTarget]
      });

      // Respect Chrome's MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND (2/sec)
      await sleep(i === 0 ? 150 : 560);

      const dataUrl = await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' });
      const res = await fetch(dataUrl);
      const blob = await res.blob();
      const bitmap = await createImageBitmap(blob);
      slices.push({ y: targetY, bitmap });
    }
  } finally {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (origX, origY, targetType) => {
        const el = document.getElementById('__ag_capture_scrollbar_hide');
        if (el) el.remove();
        if (targetType === 'container') {
          const c = document.querySelector('[data-ag-scroll-target="1"]');
          if (c) {
            c.scrollTop = origY;
            c.removeAttribute('data-ag-scroll-target');
          }
        } else {
          window.scrollTo({ top: origY, left: origX, behavior: 'instant' });
        }
      },
      args: [scrollX, scrollY, scrollTarget]
    }).catch(() => {});
  }

  if (slices.length === 0) {
    return chrome.tabs.captureVisibleTab(tab.windowId, { format: 'png' });
  }

  const firstBitmap = slices[0].bitmap;
  const scale = firstBitmap.height / innerHeight;
  const canvasWidth = firstBitmap.width;
  const canvasHeight = Math.round(scrollHeight * scale);

  const canvas = new OffscreenCanvas(canvasWidth, canvasHeight);
  const ctx = canvas.getContext('2d');

  for (const slice of slices) {
    const destY = Math.round(slice.y * scale);
    ctx.drawImage(slice.bitmap, 0, destY);
    slice.bitmap.close();
  }

  const finalBlob = await canvas.convertToBlob({ type: 'image/png' });
  return blobToDataUrl(finalBlob);
}

async function captureActiveTab({
  flowName = 'eden',
  stepLabel = '',
  stateTag = '',
  attachToLastStep = false,
  saveWhat = 'both',
  saveWhere = 'workspace',
  serverUrl = DEFAULT_SERVER_URL
} = {}) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) {
    throw new Error('No active tab found.');
  }

  const wantScreenshot = saveWhat === 'both' || saveWhat === 'screenshot';
  const wantCode = saveWhat === 'both' || saveWhat === 'code';

  const screenshotDataUrl = wantScreenshot ? await captureFullPageScreenshot(tab) : null;

  let pageData = {
    url: tab.url || '',
    title: tab.title || '',
    capturedAt: new Date().toISOString()
  };

  let networkLog = [];
  try {
    const netRes = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      world: 'MAIN',
      func: () => (Array.isArray(window.__agNetworkLog) ? window.__agNetworkLog : [])
    });
    networkLog = netRes?.[0]?.result || [];
  } catch {
    networkLog = [];
  }

  if (wantCode) {
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: extractPageData
    });
    const extracted = results?.[0]?.result;
    if (!extracted) {
      throw new Error('Could not extract DOM from this page.');
    }
    pageData = extracted;
  }

  const cleanFlow = (flowName || 'eden').trim().toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
  const cleanLabel = (stepLabel || '').trim().toLowerCase().replace(/[^a-z0-9-_]+/g, '-');
  const cleanState = (stateTag || '').trim().toLowerCase().replace(/[^a-z0-9-_]+/g, '-');

  const payload = {
    flowName: cleanFlow,
    stepLabel: cleanLabel,
    stateTag: cleanState,
    attachToLastStep: Boolean(attachToLastStep),
    saveWhat,
    ...pageData,
    network: networkLog,
    screenshotDataUrl
  };

  let serverResponse = null;
  let serverError = null;
  let downloadedFiles = [];

  if (saveWhere === 'workspace') {
    try {
      const res = await fetch(`${serverUrl}/capture`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        throw new Error(`Server returned ${res.status}`);
      }
      serverResponse = await res.json();
    } catch (err) {
      serverError = err.message || 'Local capture server not reachable';
    }
  } else if (saveWhere === 'downloads') {
    const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    const prefix = `antigravity-captures/${cleanFlow}/${cleanLabel || stamp}`;

    if (screenshotDataUrl) {
      await chrome.downloads.download({
        url: screenshotDataUrl,
        filename: `${prefix}/screenshot.png`,
        saveAs: false
      });
      downloadedFiles.push('screenshot.png');
    }
    if (wantCode && payload.html) {
      const htmlUrl = `data:text/html;charset=utf-8,${encodeURIComponent(payload.html)}`;
      await chrome.downloads.download({
        url: htmlUrl,
        filename: `${prefix}/dom.html`,
        saveAs: false
      });
      downloadedFiles.push('dom.html');
    }
    if (wantCode && payload.css) {
      const cssUrl = `data:text/css;charset=utf-8,${encodeURIComponent(payload.css)}`;
      await chrome.downloads.download({
        url: cssUrl,
        filename: `${prefix}/styles.css`,
        saveAs: false
      });
      downloadedFiles.push('styles.css');
    }
    if (wantCode && payload.tokens) {
      const tokensUrl = `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(payload.tokens, null, 2))}`;
      await chrome.downloads.download({
        url: tokensUrl,
        filename: `${prefix}/tokens.json`,
        saveAs: false
      });
      downloadedFiles.push('tokens.json');
    }
  }

  const historyEntry = {
    id: Date.now(),
    flowName: payload.flowName,
    stepLabel: payload.stepLabel,
    url: payload.url,
    title: payload.title,
    capturedAt: payload.capturedAt,
    savedToServer: Boolean(serverResponse),
    stepDir: serverResponse?.stepDir || (downloadedFiles.length ? `Downloads/${cleanFlow}` : null),
    promptHint: serverResponse?.promptHint || null,
    serverError
  };

  const stored = await chrome.storage.local.get(['captureHistory']);
  const history = [historyEntry, ...(stored.captureHistory || [])].slice(0, 15);
  await chrome.storage.local.set({ captureHistory: history, lastCapture: payload });

  const badgeOk = Boolean(serverResponse) || downloadedFiles.length > 0 || saveWhere === 'clipboard';
  await chrome.action.setBadgeText({ text: badgeOk ? 'OK' : 'LOC' });
  await chrome.action.setBadgeBackgroundColor({ color: badgeOk ? '#16A34A' : '#D97706' });
  setTimeout(() => {
    chrome.action.setBadgeText({ text: '' }).catch(() => {});
  }, 2500);

  return { payload, serverResponse, serverError, downloadedFiles, historyEntry };
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== 'capture-step') return;
  const {
    flowName = 'eden',
    saveWhat = 'both',
    saveWhere = 'workspace',
    serverUrl = DEFAULT_SERVER_URL
  } = await chrome.storage.local.get(['flowName', 'saveWhat', 'saveWhere', 'serverUrl']);
  try {
    await captureActiveTab({ flowName, saveWhat, saveWhere, serverUrl });
  } catch (err) {
    console.error('Shortcut capture failed:', err);
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === 'CAPTURE_STEP') {
    captureActiveTab(message.options)
      .then((res) => sendResponse({ ok: true, ...res }))
      .catch((err) => sendResponse({ ok: false, error: err.message }));
    return true;
  }
  return false;
});
