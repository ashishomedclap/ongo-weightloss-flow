import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const CAPTURES_DIR = path.join(ROOT_DIR, 'captures');
const PORT = Number(process.env.CAPTURE_PORT || 4173);

const sseClients = new Set();

function broadcastEvent(eventName, data) {
  const payload = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(payload);
    } catch {
      sseClients.delete(res);
    }
  }
}

function sanitizeSegment(value, fallback = 'step') {
  const cleaned = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return cleaned || fallback;
}

function getTargetStepFolder(flowDir, stepLabel, url, attachToLastStep) {
  if (!fs.existsSync(flowDir)) {
    fs.mkdirSync(flowDir, { recursive: true });
  }
  const existing = fs.readdirSync(flowDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^step_\d+/.test(d.name))
    .sort((a, b) => a.name.localeCompare(b.name));

  if (attachToLastStep && existing.length > 0) {
    return existing[existing.length - 1].name;
  }

  let maxNum = 0;
  for (const dir of existing) {
    const match = dir.name.match(/^step_(\d+)/);
    if (match) {
      maxNum = Math.max(maxNum, Number(match[1]));
    }
  }
  const nextNum = String(maxNum + 1).padStart(2, '0');

  let slug = stepLabel;
  if (!slug && url) {
    try {
      const parsed = new URL(url);
      slug = parsed.pathname.split('/').filter(Boolean).pop() || 'index';
    } catch {
      slug = 'page';
    }
  }
  return `step_${nextNum}_${sanitizeSegment(slug, 'page')}`;
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

function listCapturedSteps() {
  if (!fs.existsSync(CAPTURES_DIR)) return [];
  const items = [];
  for (const flow of fs.readdirSync(CAPTURES_DIR, { withFileTypes: true })) {
    if (!flow.isDirectory()) continue;
    const flowPath = path.join(CAPTURES_DIR, flow.name);
    for (const step of fs.readdirSync(flowPath, { withFileTypes: true })) {
      if (!step.isDirectory()) continue;
      const stepPath = path.join(flowPath, step.name);
      const files = fs.readdirSync(stepPath);
      let meta = {};
      if (files.includes('meta.json')) {
        try {
          meta = JSON.parse(fs.readFileSync(path.join(stepPath, 'meta.json'), 'utf8'));
        } catch {
          // ignore
        }
      }
      items.push({
        flowName: flow.name,
        stepFolder: step.name,
        relDir: `captures/${flow.name}/${step.name}`,
        url: meta.url || '',
        title: meta.title || '',
        capturedAt: meta.capturedAt || '',
        palette: (meta.tokens?.palette || []).slice(0, 8),
        files
      });
    }
  }
  return items.sort((a, b) => a.stepFolder.localeCompare(b.stepFolder));
}

function renderDashboardHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Antigravity Flow Capture Dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0b1120; color: #f8fafc; margin: 0; padding: 24px; }
    .wrap { max-width: 1240px; margin: 0 auto; }
    header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; flex-wrap: wrap; gap: 12px; }
    h1 { margin: 0; font-size: 22px; letter-spacing: -0.02em; }
    .sub { font-size: 13px; color: #94a3b8; margin-top: 4px; }
    .pill { background: rgba(16,185,129,0.16); color: #34d399; padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; }
    .dot { width: 8px; height: 8px; border-radius: 999px; background: #34d399; display: inline-block; }
    .toolbar { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 18px; background: #111827; border: 1px solid #1e293b; padding: 12px 14px; border-radius: 12px; }
    .flows { display: flex; gap: 8px; flex-wrap: wrap; }
    .flow-btn { background: #1e293b; color: #cbd5e1; border: 1px solid #334155; padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 600; cursor: pointer; }
    .flow-btn.active { background: #0284c7; border-color: #38bdf8; color: #ffffff; }
    .view-toggle { display: inline-flex; gap: 6px; }
    .batch-btn { background: linear-gradient(135deg, #10b981, #059669); color: #ffffff; border: none; padding: 8px 14px; border-radius: 8px; font-size: 12.5px; font-weight: 700; cursor: pointer; }
    .flow-map { display: none; align-items: center; gap: 14px; overflow-x: auto; padding: 18px 8px; }
    .flow-map.active { display: flex; }
    .map-node { min-width: 220px; max-width: 220px; background: #111827; border: 1px solid #334155; border-radius: 12px; overflow: hidden; flex-shrink: 0; cursor: pointer; }
    .map-node img { width: 100%; height: 130px; object-fit: cover; object-position: top; display: block; }
    .map-node-body { padding: 10px; font-size: 12px; }
    .map-arrow { font-size: 20px; color: #38bdf8; flex-shrink: 0; font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 16px; }
    .card { background: #111827; border: 1px solid #1e293b; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; }
    .card img { width: 100%; height: 210px; object-fit: cover; object-position: top; display: block; background: #020617; cursor: pointer; }
    .no-img { height: 120px; display: flex; align-items: center; justify-content: center; background: #020617; color: #64748b; font-size: 13px; }
    .body { padding: 14px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
    .top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .badge { font-size: 11px; font-weight: 700; text-transform: uppercase; background: #1e293b; color: #38bdf8; padding: 2px 8px; border-radius: 999px; }
    .swatches { display: flex; gap: 4px; }
    .swatch { width: 14px; height: 14px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.2); }
    h3 { margin: 0; font-size: 15px; }
    .url { margin: 0; font-size: 12px; color: #94a3b8; word-break: break-all; }
    .links { font-size: 12px; color: #cbd5e1; display: flex; flex-wrap: wrap; gap: 8px; }
    .links a { color: #38bdf8; text-decoration: none; }
    .actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: auto; padding-top: 6px; }
    .btn-sm { padding: 8px 10px; border-radius: 8px; border: none; font-weight: 700; cursor: pointer; font-size: 12px; }
    .btn-inspect { background: #1e293b; color: #f8fafc; border: 1px solid #334155; }
    .btn-copy { background: #10b981; color: #ffffff; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(2,6,23,0.84); display: none; align-items: center; justify-content: center; padding: 20px; z-index: 50; }
    .modal-backdrop.open { display: flex; }
    .modal { background: #0f172a; border: 1px solid #334155; border-radius: 16px; width: 100%; max-width: 1160px; height: 85vh; display: flex; flex-direction: column; overflow: hidden; }
    .modal-head { padding: 12px 16px; border-bottom: 1px solid #1e293b; display: flex; align-items: center; justify-content: space-between; }
    .modal-body { display: grid; grid-template-columns: 1fr 1fr; flex: 1; min-height: 0; }
    .modal-left { background: #020617; overflow: auto; padding: 16px; display: flex; justify-content: center; align-items: flex-start; }
    .modal-left img { max-width: 100%; border-radius: 8px; border: 1px solid #1e293b; }
    .modal-right { display: flex; flex-direction: column; border-left: 1px solid #1e293b; min-height: 0; }
    .tabs { display: flex; gap: 6px; padding: 10px 14px; border-bottom: 1px solid #1e293b; background: #111827; }
    .tab { background: #1e293b; color: #cbd5e1; border: none; padding: 6px 10px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; }
    .tab.active { background: #0284c7; color: #fff; }
    pre { margin: 0; padding: 14px; overflow: auto; flex: 1; font-size: 12px; line-height: 1.45; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div>
        <h1>Antigravity Flow Capture Dashboard</h1>
        <div class="sub">Live workspace: <code>${CAPTURES_DIR}</code></div>
      </div>
      <div class="pill"><span class="dot"></span> Live Auto-Refresh · :${PORT}</div>
    </header>

    <div class="toolbar">
      <div id="flow-tabs" class="flows"></div>
      <div class="view-toggle">
        <button id="view-grid-btn" class="flow-btn active">Grid View</button>
        <button id="view-map-btn" class="flow-btn">Flow Map</button>
        <button id="copy-mermaid-btn" class="flow-btn">Copy Mermaid</button>
        <button id="batch-copy-btn" class="batch-btn">Batch Copy All Steps</button>
      </div>
    </div>

    <div id="flow-map" class="flow-map"></div>
    <div id="grid" class="grid"></div>
  </div>

  <div id="modal" class="modal-backdrop">
    <div class="modal">
      <div class="modal-head">
        <strong id="modal-title">Step Inspector</strong>
        <button id="modal-close" class="btn-sm btn-inspect">Close</button>
      </div>
      <div class="modal-body">
        <div class="modal-left"><img id="modal-img" alt="Screenshot" /></div>
        <div class="modal-right">
          <div class="tabs">
            <button class="tab active" data-file="tokens.json">tokens.json</button>
            <button class="tab" data-file="network.json">network.json</button>
            <button class="tab" data-file="dom.html">dom.html</button>
            <button class="tab" data-file="styles.css">styles.css</button>
            <button class="tab" data-file="meta.json">meta.json</button>
            <button id="copy-tab-btn" class="tab" style="margin-left:auto;background:#10b981;color:#fff;">Copy</button>
          </div>
          <pre id="modal-code">Loading...</pre>
        </div>
      </div>
    </div>
  </div>

  <script>
    let allSteps = [];
    let activeFlow = 'all';
    let viewMode = 'grid';
    let currentStep = null;
    let currentFile = 'tokens.json';

    async function loadSteps() {
      const res = await fetch('/api/captures');
      allSteps = await res.json();
      render();
    }

    function render() {
      const flowNames = ['all', ...new Set(allSteps.map(s => s.flowName))];
      const flowTabs = document.getElementById('flow-tabs');
      flowTabs.innerHTML = '';
      for (const f of flowNames) {
        const btn = document.createElement('button');
        btn.className = 'flow-btn' + (activeFlow === f ? ' active' : '');
        btn.textContent = f === 'all' ? \`All Flows (\${allSteps.length})\` : \`\${f} (\${allSteps.filter(s => s.flowName === f).length})\`;
        btn.onclick = () => { activeFlow = f; render(); };
        flowTabs.appendChild(btn);
      }

      const visible = activeFlow === 'all' ? allSteps : allSteps.filter(s => s.flowName === activeFlow);
      const grid = document.getElementById('grid');
      const flowMap = document.getElementById('flow-map');
      grid.style.display = viewMode === 'grid' ? 'grid' : 'none';
      flowMap.classList.toggle('active', viewMode === 'map');

      flowMap.innerHTML = '';
      visible.forEach((s, idx) => {
        const node = document.createElement('div');
        node.className = 'map-node';
        const hasImg = s.files.includes('screenshot.png');
        const states = s.files.filter(f => f.startsWith('screenshot_') && f.endsWith('.png')).length;
        node.innerHTML = \`
          \${hasImg ? \`<img src="/\${s.relDir}/screenshot.png" alt="\${s.stepFolder}" />\` : '<div class="no-img">Code Only</div>'}
          <div class="map-node-body">
            <div style="font-weight:700;color:#f8fafc;">\${s.stepFolder}</div>
            <div style="color:#94a3b8;font-size:11px;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">\${s.url || ''}</div>
            \${states > 0 ? \`<div style="color:#34d399;font-size:11px;margin-top:4px;">+\${states} extra state(s)</div>\` : ''}
          </div>\`;
        node.onclick = () => openModal(s);
        flowMap.appendChild(node);
        if (idx < visible.length - 1) {
          const arrow = document.createElement('div');
          arrow.className = 'map-arrow';
          arrow.textContent = '→';
          flowMap.appendChild(arrow);
        }
      });

      grid.innerHTML = '';
      if (visible.length === 0) {
        grid.innerHTML = '<p style="color:#94a3b8;">No captures yet. Use the Chrome Extension to capture a page.</p>';
        return;
      }

      for (const s of visible) {
        const card = document.createElement('div');
        card.className = 'card';
        const hasImg = s.files.includes('screenshot.png');
        const swatches = (s.palette || []).map(p => \`<span class="swatch" style="background:\${p.color}" title="\${p.color}"></span>\`).join('');
        const links = s.files.map(f => \`<a href="/\${s.relDir}/\${f}" target="_blank">\${f}</a>\`).join('');
        const promptText = \`Captured \${s.flowName} step in \${s.relDir}/ (\${s.files.join(', ')}). Please inspect and build this step.\`;

        card.innerHTML = \`
          \${hasImg ? \`<img src="/\${s.relDir}/screenshot.png" alt="\${s.stepFolder}" />\` : '<div class="no-img">Code Only Capture</div>'}
          <div class="body">
            <div class="top-row">
              <span class="badge">\${s.flowName}</span>
              <div class="swatches">\${swatches}</div>
            </div>
            <h3>\${s.stepFolder}</h3>
            <p class="url">\${s.url || 'No URL'}</p>
            <div class="links">\${links}</div>
            <div class="actions">
              <button class="btn-sm btn-inspect">Inspect Side-by-Side</button>
              <button class="btn-sm btn-copy">Copy Prompt</button>
            </div>
          </div>\`;

        const imgEl = card.querySelector('img');
        if (imgEl) imgEl.onclick = () => openModal(s);
        card.querySelector('.btn-inspect').onclick = () => openModal(s);
        const copyBtn = card.querySelector('.btn-copy');
        copyBtn.onclick = async () => {
          await navigator.clipboard.writeText(promptText);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => copyBtn.textContent = 'Copy Prompt', 1400);
        };
        grid.appendChild(card);
      }
    }

    async function loadModalCode() {
      const codeEl = document.getElementById('modal-code');
      if (!currentStep) return;
      if (!currentStep.files.includes(currentFile)) {
        codeEl.textContent = \`\${currentFile} was not saved for this step.\`;
        return;
      }
      codeEl.textContent = 'Loading...';
      const res = await fetch(\`/\${currentStep.relDir}/\${currentFile}\`);
      codeEl.textContent = await res.text();
    }

    function openModal(step) {
      currentStep = step;
      currentFile = step.files.includes('tokens.json') ? 'tokens.json' : (step.files.includes('dom.html') ? 'dom.html' : 'meta.json');
      document.getElementById('modal-title').textContent = \`\${step.flowName} / \${step.stepFolder}\`;
      const img = document.getElementById('modal-img');
      img.src = step.files.includes('screenshot.png') ? \`/\${step.relDir}/screenshot.png\` : '';
      img.style.display = step.files.includes('screenshot.png') ? 'block' : 'none';
      document.querySelectorAll('.tab[data-file]').forEach(t => {
        t.classList.toggle('active', t.dataset.file === currentFile);
      });
      document.getElementById('modal').classList.add('open');
      loadModalCode();
    }

    document.getElementById('modal-close').onclick = () => document.getElementById('modal').classList.remove('open');
    document.querySelectorAll('.tab[data-file]').forEach(tab => {
      tab.onclick = () => {
        currentFile = tab.dataset.file;
        document.querySelectorAll('.tab[data-file]').forEach(t => t.classList.toggle('active', t === tab));
        loadModalCode();
      };
    });
    document.getElementById('copy-tab-btn').onclick = async () => {
      const text = document.getElementById('modal-code').textContent;
      await navigator.clipboard.writeText(text);
      document.getElementById('copy-tab-btn').textContent = 'Copied!';
      setTimeout(() => document.getElementById('copy-tab-btn').textContent = 'Copy', 1400);
    };

    document.getElementById('view-grid-btn').onclick = () => {
      viewMode = 'grid';
      document.getElementById('view-grid-btn').classList.add('active');
      document.getElementById('view-map-btn').classList.remove('active');
      render();
    };
    document.getElementById('view-map-btn').onclick = () => {
      viewMode = 'map';
      document.getElementById('view-map-btn').classList.add('active');
      document.getElementById('view-grid-btn').classList.remove('active');
      render();
    };
    document.getElementById('copy-mermaid-btn').onclick = async () => {
      const visible = activeFlow === 'all' ? allSteps : allSteps.filter(s => s.flowName === activeFlow);
      const lines = ['flowchart LR'];
      visible.forEach((s, idx) => {
        const id = \`S\${idx + 1}\`;
        const label = s.stepFolder.replace(/"/g, "'");
        lines.push(\`  \${id}["\${label}"]\`);
        if (idx > 0) lines.push(\`  S\${idx} --> \${id}\`);
      });
      await navigator.clipboard.writeText(lines.join('\\n'));
      const btn = document.getElementById('copy-mermaid-btn');
      btn.textContent = 'Mermaid Copied!';
      setTimeout(() => btn.textContent = 'Copy Mermaid', 1500);
    };

    document.getElementById('batch-copy-btn').onclick = async () => {
      const visible = activeFlow === 'all' ? allSteps : allSteps.filter(s => s.flowName === activeFlow);
      const summary = visible.map((s, i) => \`\${i + 1}. \${s.relDir}/ (\${s.files.join(', ')}) — \${s.url}\`).join('\\n');
      const prompt = \`Please inspect and build these captured \${activeFlow} steps:\\n\${summary}\`;
      await navigator.clipboard.writeText(prompt);
      const btn = document.getElementById('batch-copy-btn');
      btn.textContent = \`Copied \${visible.length} steps!\`;
      setTimeout(() => btn.textContent = 'Batch Copy All Steps for Antigravity', 1500);
    };

    const events = new EventSource('/events');
    events.addEventListener('capture', () => loadSteps());
    loadSteps();
  </script>
</body>
</html>`;
}

const MIME_TYPES = {
  '.png': 'image/png',
  '.html': 'text/plain; charset=utf-8',
  '.css': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(renderDashboardHtml());
    return;
  }

  if (req.method === 'GET' && req.url === '/api/captures') {
    sendJson(res, 200, listCapturedSteps());
    return;
  }

  if (req.method === 'GET' && req.url === '/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    });
    res.write('event: connected\ndata: {}\n\n');
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  if (req.method === 'GET' && req.url === '/health') {
    sendJson(res, 200, { ok: true, service: 'antigravity-flow-capture', port: PORT });
    return;
  }

  if (req.method === 'GET' && req.url?.startsWith('/captures/')) {
    const safeRel = path.normalize(req.url.replace(/^\/+/, '')).replace(/^(\.\.(\/|\\|$))+/, '');
    const fullPath = path.join(ROOT_DIR, safeRel);
    if (fullPath.startsWith(CAPTURES_DIR) && fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(fullPath).pipe(res);
      return;
    }
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  if (req.method === 'POST' && req.url === '/capture') {
    const chunks = [];
    let totalBytes = 0;
    const MAX_BYTES = 50 * 1024 * 1024;

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BYTES) {
        sendJson(res, 413, { error: 'Payload too large' });
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const flowName = sanitizeSegment(body.flowName, 'eden');
        const flowDir = path.join(CAPTURES_DIR, flowName);
        const folderName = getTargetStepFolder(flowDir, body.stepLabel, body.url, Boolean(body.attachToLastStep));
        const stepPath = path.join(flowDir, folderName);
        fs.mkdirSync(stepPath, { recursive: true });

        const stateSuffix = body.stateTag ? `_${sanitizeSegment(body.stateTag, 'state')}` : (body.attachToLastStep ? `_state_${Date.now()}` : '');
        const savedFiles = [];

        if (typeof body.screenshotDataUrl === 'string' && body.screenshotDataUrl.startsWith('data:image/png;base64,')) {
          const base64 = body.screenshotDataUrl.replace(/^data:image\/png;base64,/, '');
          const imgName = `screenshot${stateSuffix}.png`;
          fs.writeFileSync(path.join(stepPath, imgName), Buffer.from(base64, 'base64'));
          savedFiles.push(imgName);
        }

        if (typeof body.html === 'string' && body.html.length > 0) {
          const htmlName = `dom${stateSuffix}.html`;
          fs.writeFileSync(path.join(stepPath, htmlName), body.html, 'utf8');
          savedFiles.push(htmlName);
        }

        if (typeof body.css === 'string' && body.css.length > 0) {
          const cssName = `styles${stateSuffix}.css`;
          fs.writeFileSync(path.join(stepPath, cssName), body.css, 'utf8');
          savedFiles.push(cssName);
        }

        if (body.tokens && !stateSuffix) {
          fs.writeFileSync(path.join(stepPath, 'tokens.json'), JSON.stringify(body.tokens, null, 2), 'utf8');
          savedFiles.push('tokens.json');
        }

        if (Array.isArray(body.network) && body.network.length > 0) {
          fs.writeFileSync(path.join(stepPath, `network${stateSuffix}.json`), JSON.stringify(body.network, null, 2), 'utf8');
          savedFiles.push(`network${stateSuffix}.json`);
        }

        const meta = {
          flowName,
          stepFolder: folderName,
          saveWhat: body.saveWhat || 'both',
          stateTag: body.stateTag || '',
          url: body.url || '',
          title: body.title || '',
          capturedAt: body.capturedAt || new Date().toISOString(),
          viewport: body.viewport || null,
          tokens: body.tokens || null,
          stylesheetLinks: body.stylesheetLinks || [],
          assets: body.assets || null,
          networkCount: Array.isArray(body.network) ? body.network.length : 0
        };
        if (!stateSuffix || !fs.existsSync(path.join(stepPath, 'meta.json'))) {
          fs.writeFileSync(path.join(stepPath, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');
          savedFiles.push('meta.json');
        }

        const relDir = path.relative(ROOT_DIR, stepPath).replace(/\\/g, '/');
        const promptHint = `Captured ${flowName} step in ${relDir}/ (${savedFiles.join(', ')}). Please inspect and build this step.`;
        console.log(`[capture] Saved ${relDir} (${body.url || 'unknown url'})`);

        broadcastEvent('capture', { relDir, flowName, stepFolder: folderName });

        sendJson(res, 200, {
          ok: true,
          stepDir: relDir,
          promptHint,
          files: savedFiles
        });
      } catch (err) {
        console.error('[capture] Error:', err.message);
        sendJson(res, 400, { error: err.message });
      }
    });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Antigravity Flow Capture server listening at http://localhost:${PORT}`);
  console.log(`Captures will be saved to: ${CAPTURES_DIR}`);
});
