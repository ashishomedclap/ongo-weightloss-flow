const DEFAULT_SERVER_URL = 'http://localhost:4173';

const flowInput = document.getElementById('flow-name');
const stepInput = document.getElementById('step-label');
const saveWhatSelect = document.getElementById('save-what');
const saveWhereSelect = document.getElementById('save-where');
const stateTagSelect = document.getElementById('state-tag');
const attachLastCheckbox = document.getElementById('attach-last');
const serverStatusEl = document.getElementById('server-status');
const captureBtn = document.getElementById('capture-btn');
const copyCodeBtn = document.getElementById('copy-code-btn');
const copyImgBtn = document.getElementById('copy-img-btn');
const statusMsgEl = document.getElementById('status-msg');
const historyListEl = document.getElementById('history-list');

function showMessage(text, type = '') {
  statusMsgEl.textContent = text;
  statusMsgEl.className = `message visible ${type}`.trim();
}

async function checkServerHealth() {
  try {
    const res = await fetch(`${DEFAULT_SERVER_URL}/health`);
    if (res.ok) {
      serverStatusEl.textContent = 'Server :4173';
      serverStatusEl.className = 'status-pill online';
      return true;
    }
  } catch {
    // ignore
  }
  serverStatusEl.textContent = 'Server Offline';
  serverStatusEl.className = 'status-pill offline';
  return false;
}

function buildCodeClipboardText(payload) {
  return [
    `# Captured Step (${payload.flowName}${payload.stepLabel ? ` / ${payload.stepLabel}` : ''})`,
    `URL: ${payload.url}`,
    `Title: ${payload.title}`,
    payload.viewport ? `Viewport: ${payload.viewport.width}x${payload.viewport.height}` : '',
    '',
    payload.tokens ? '## Design Tokens\n```json\n' + JSON.stringify(payload.tokens, null, 2) + '\n```\n' : '',
    payload.html ? '## HTML\n```html\n' + payload.html + '\n```\n' : '',
    payload.css ? '## CSS\n```css\n' + payload.css + '\n```' : ''
  ].filter(Boolean).join('\n');
}

async function copyImageDataUrlToClipboard(dataUrl) {
  const response = await fetch(dataUrl);
  const blob = await response.blob();
  await navigator.clipboard.write([
    new ClipboardItem({ 'image/png': blob })
  ]);
}

async function renderHistory() {
  const { captureHistory = [] } = await chrome.storage.local.get(['captureHistory']);
  historyListEl.innerHTML = '';
  if (captureHistory.length === 0) {
    historyListEl.innerHTML = '<div style="font-size:11px;color:#64748b;">No captures yet.</div>';
    return;
  }

  for (const item of captureHistory) {
    const row = document.createElement('div');
    row.className = 'history-item';

    const meta = document.createElement('div');
    meta.className = 'history-meta';
    meta.textContent = item.stepDir || item.title || item.url;
    meta.title = item.stepDir || item.url;

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-mini';
    copyBtn.textContent = 'Copy';
    copyBtn.addEventListener('click', async () => {
      const text = item.promptHint || `Captured ${item.url} (${item.title})`;
      await navigator.clipboard.writeText(text);
      showMessage('Copied Antigravity reference to clipboard.', 'success');
    });

    row.appendChild(meta);
    row.appendChild(copyBtn);
    historyListEl.appendChild(row);
  }
}

async function runCapture() {
  const flowName = flowInput.value.trim() || 'eden';
  const stepLabel = stepInput.value.trim();
  const saveWhat = saveWhatSelect.value;
  const saveWhere = saveWhereSelect.value;
  const stateTag = stateTagSelect.value;
  const attachToLastStep = attachLastCheckbox.checked;

  await chrome.storage.local.set({ flowName, saveWhat, saveWhere });

  captureBtn.disabled = true;
  captureBtn.textContent = saveWhat === 'code' ? 'Capturing Code...' : 'Capturing Full Page...';
  showMessage(
    saveWhat === 'code'
      ? 'Extracting DOM & CSS...'
      : 'Scrolling & capturing full-page screenshot...'
  );

  chrome.runtime.sendMessage(
    {
      type: 'CAPTURE_STEP',
      options: { flowName, stepLabel, stateTag, attachToLastStep, saveWhat, saveWhere, serverUrl: DEFAULT_SERVER_URL }
    },
    async (response) => {
      captureBtn.disabled = false;
      captureBtn.textContent = 'Capture Full Page';

      if (chrome.runtime.lastError) {
        showMessage(chrome.runtime.lastError.message || 'Background worker error.', 'error');
        return;
      }

      if (!response || !response.ok) {
        showMessage(response?.error || 'Capture failed.', 'error');
        return;
      }

      const { payload, serverResponse, serverError, downloadedFiles } = response;

      if (saveWhere === 'workspace' && serverResponse) {
        try {
          await navigator.clipboard.writeText(serverResponse.promptHint);
        } catch {
          // ignore
        }
        stepInput.value = '';
        showMessage(
          `Saved (${serverResponse.files.join(', ')}) to ${serverResponse.stepDir} & copied Antigravity prompt.`,
          'success'
        );
      } else if (saveWhere === 'downloads' && downloadedFiles?.length) {
        stepInput.value = '';
        showMessage(
          `Saved ${downloadedFiles.length} file(s) to Downloads/antigravity-captures/${payload.flowName}/.`,
          'success'
        );
      } else {
        try {
          if (saveWhat === 'screenshot' && payload.screenshotDataUrl) {
            await copyImageDataUrlToClipboard(payload.screenshotDataUrl);
            showMessage('Copied full-page screenshot PNG to clipboard!', 'success');
          } else {
            await navigator.clipboard.writeText(buildCodeClipboardText(payload));
            const extra = saveWhere === 'workspace' && serverError ? ` (Server offline: ${serverError})` : '';
            showMessage(
              `Copied ${saveWhat === 'both' ? 'HTML + CSS (use Copy Screenshot for PNG)' : 'HTML + CSS'} to clipboard.${extra}`,
              saveWhere === 'workspace' && serverError ? 'error' : 'success'
            );
          }
        } catch (err) {
          showMessage(`Capture ready, but clipboard failed: ${err.message}`, 'error');
        }
      }

      await renderHistory();
    }
  );
}

copyCodeBtn.addEventListener('click', async () => {
  const { lastCapture } = await chrome.storage.local.get(['lastCapture']);
  if (!lastCapture || (!lastCapture.html && !lastCapture.css)) {
    showMessage('Capture code first.', 'error');
    return;
  }
  await navigator.clipboard.writeText(buildCodeClipboardText(lastCapture));
  showMessage('Copied HTML + CSS + design tokens to clipboard.', 'success');
});

copyImgBtn.addEventListener('click', async () => {
  const { lastCapture } = await chrome.storage.local.get(['lastCapture']);
  if (!lastCapture?.screenshotDataUrl) {
    showMessage('Capture a screenshot first.', 'error');
    return;
  }
  await copyImageDataUrlToClipboard(lastCapture.screenshotDataUrl);
  showMessage('Copied screenshot PNG to clipboard! Paste directly into Antigravity.', 'success');
});

captureBtn.addEventListener('click', runCapture);

flowInput.addEventListener('change', () => {
  chrome.storage.local.set({ flowName: flowInput.value.trim() || 'eden' });
});
saveWhatSelect.addEventListener('change', () => {
  chrome.storage.local.set({ saveWhat: saveWhatSelect.value });
});
saveWhereSelect.addEventListener('change', () => {
  chrome.storage.local.set({ saveWhere: saveWhereSelect.value });
});

(async () => {
  const { flowName, saveWhat, saveWhere } = await chrome.storage.local.get([
    'flowName',
    'saveWhat',
    'saveWhere'
  ]);
  if (flowName) flowInput.value = flowName;
  if (saveWhat) saveWhatSelect.value = saveWhat;
  if (saveWhere) saveWhereSelect.value = saveWhere;
  await checkServerHealth();
  await renderHistory();
})();
