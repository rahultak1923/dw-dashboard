(function () {
  function ensureLoader() {
    let loader = document.getElementById('globalSheetLoader');
    if (!loader) {
      loader = document.createElement('div');
      loader.id = 'globalSheetLoader';
      loader.className = 'sheet-loader-backdrop';
      loader.innerHTML = `
        <div class="sheet-loader-card" role="status" aria-live="polite">
          <div class="sheet-spinner"></div>
          <div class="sheet-loader-title" id="sheetLoaderText">Syncing with Google Sheets...</div>
          <div class="sheet-loader-sub">Please wait a moment while data updates</div>
        </div>
      `;
      document.body.appendChild(loader);
    }
    return loader;
  }

  window.showLoader = function (message) {
    const loader = ensureLoader();
    const label = document.getElementById('sheetLoaderText');
    if (label && message) label.textContent = message;
    loader.classList.add('active');
  };

  window.hideLoader = function () {
    const loader = document.getElementById('globalSheetLoader');
    if (loader) loader.classList.remove('active');
  };

  window.showToast = function (message, isError) {
    let toast = document.getElementById('appToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'appToast';
      toast.className = 'app-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.toggle('error', Boolean(isError));
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  };

  window.formatINR = function (num) {
    const val = Number(num || 0);
    return '₹' + val.toLocaleString('en-IN', { maximumFractionDigits: 0 });
  };

  window.formatPhoneWa = function (phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length === 10) return '91' + digits;
    return digits;
  };

  window.openWhatsAppDirect = function (phone, messageText) {
    const formatted = window.formatPhoneWa(phone);
    if (!formatted) {
      window.showToast('Valid WhatsApp phone number missing', true);
      return;
    }
    const url = `https://wa.me/${formatted}?text=${encodeURIComponent(messageText || '')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  window.sheetGetAll = async function (loaderMsg) {
    const url = window.APP_CONFIG && window.APP_CONFIG.scriptUrl;
    if (!url || url.includes('YOUR_DEPLOYMENT_ID')) {
      window.showToast('Set your Google Apps Script URL in assets/js/config.js', true);
      return { clients: [], invoices: [], offers: [] };
    }
    window.showLoader(loaderMsg || 'Fetching data from Google Sheets...');
    try {
      const res = await fetch(`${url}?action=getAll`, { method: 'GET' });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Failed to fetch data');
      return {
        clients: Array.isArray(json.clients) ? json.clients : [],
        invoices: Array.isArray(json.invoices) ? json.invoices : [],
        offers: Array.isArray(json.offers) ? json.offers : []
      };
    } catch (err) {
      window.showToast('Sheet Sync Error: ' + err.message, true);
      return { clients: [], invoices: [], offers: [] };
    } finally {
      window.hideLoader();
    }
  };

  window.sheetPost = async function (action, data, loaderMsg) {
    const url = window.APP_CONFIG && window.APP_CONFIG.scriptUrl;
    if (!url || url.includes('YOUR_DEPLOYMENT_ID')) {
      window.showToast('Set your Google Apps Script URL in assets/js/config.js', true);
      return { ok: false };
    }
    window.showLoader(loaderMsg || 'Saving to Google Sheets...');
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: action, data: data })
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error || 'Operation failed');
      return json;
    } catch (err) {
      window.showToast('Save Error: ' + err.message, true);
      return { ok: false, error: err.message };
    } finally {
      window.hideLoader();
    }
  };
})();