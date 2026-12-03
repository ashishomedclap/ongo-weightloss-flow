(() => {
  if (window.__agNetworkHookInstalled) return;
  window.__agNetworkHookInstalled = true;
  window.__agNetworkLog = [];

  const MAX_ENTRIES = 50;
  const MAX_BODY_CHARS = 120000;

  function pushLog(entry) {
    window.__agNetworkLog.push(entry);
    if (window.__agNetworkLog.length > MAX_ENTRIES) {
      window.__agNetworkLog.shift();
    }
  }

  const origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = async function (...args) {
      const reqInfo = args[0];
      const reqInit = args[1] || {};
      const url = typeof reqInfo === 'string' ? reqInfo : (reqInfo?.url || '');
      const method = (reqInit.method || reqInfo?.method || 'GET').toUpperCase();
      const startedAt = new Date().toISOString();

      const res = await origFetch.apply(this, args);
      try {
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (ct.includes('application/json') || ct.includes('graphql') || url.includes('/api/')) {
          const clone = res.clone();
          clone.text().then((text) => {
            let parsed = null;
            try {
              parsed = JSON.parse(text);
            } catch {
              parsed = text.slice(0, MAX_BODY_CHARS);
            }
            pushLog({
              type: 'fetch',
              method,
              url,
              status: res.status,
              startedAt,
              body: parsed
            });
          }).catch(() => {});
        }
      } catch {
        // ignore logging errors
      }
      return res;
    };
  }

  const origOpen = XMLHttpRequest.prototype.open;
  const origSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    this.__agMethod = (method || 'GET').toUpperCase();
    this.__agUrl = String(url || '');
    return origOpen.apply(this, [method, url, ...rest]);
  };

  XMLHttpRequest.prototype.send = function (...args) {
    this.addEventListener('load', () => {
      try {
        const ct = (this.getResponseHeader('content-type') || '').toLowerCase();
        if (ct.includes('application/json') || (this.__agUrl || '').includes('/api/')) {
          const text = typeof this.responseText === 'string' ? this.responseText : '';
          let parsed = null;
          try {
            parsed = JSON.parse(text);
          } catch {
            parsed = text.slice(0, MAX_BODY_CHARS);
          }
          pushLog({
            type: 'xhr',
            method: this.__agMethod || 'GET',
            url: this.__agUrl || '',
            status: this.status,
            startedAt: new Date().toISOString(),
            body: parsed
          });
        }
      } catch {
        // ignore
      }
    });
    return origSend.apply(this, args);
  };
})();
