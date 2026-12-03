(function () {
  const cfg = window.APP_CONFIG || {};

  window.isAdminAuthenticated = function () {
    return localStorage.getItem(cfg.authKey || 'invoiceflow_admin_auth_v1') === 'true';
  };

  window.requireAdminAuth = function () {
    if (!window.isAdminAuthenticated()) {
      window.location.replace('login.html');
      return false;
    }
    return true;
  };

  window.logoutAdmin = function () {
    localStorage.removeItem(cfg.authKey || 'invoiceflow_admin_auth_v1');
    window.location.replace('login.html');
  };

  window.toggleMobileDrawer = function () {
    const drawer = document.getElementById('mobileMoreDrawer');
    const backdrop = document.getElementById('mobileDrawerBackdrop');
    if (!drawer || !backdrop) return;
    const isOpen = drawer.classList.toggle('open');
    backdrop.classList.toggle('open', isOpen);
  };
  window.toggleSidebarCollapse = function () {
    const shell = document.getElementById('appShell');
    if (!shell) return;
    shell.classList.toggle('sidebar-collapsed');
  };

  window.initLayout = function (activeKey, title, subtitle) {
    if (!window.requireAdminAuth()) return;

    const navItems = [
      { key: 'dashboard', label: 'Dashboard Overview', href: 'index.html', pill: '', pillCls: '', dot: false, icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
      { key: 'create-invoice', label: 'Generate Invoice', href: 'create-invoice.html', pill: 'GST', pillCls: 'blue', dot: false, icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 11v6M9 14h6"/>' },
      { key: 'invoices', label: 'All Invoices & Dues', href: 'invoices.html', pill: '', pillCls: 'amber', dot: false, icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>' },
      // { key: 'create-offer', label: 'Generate Offer Letter', href: 'create-offer.html', pill: 'HR', pillCls: '', dot: false, icon: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/>' },
      // { key: 'offers', label: 'All Offer Letters', href: 'offers.html', pill: '', pillCls: '', dot: false, icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>' },
      { key: 'clients', label: 'All Clients', href: 'clients.html', pill: '', pillCls: '', dot: false, icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>' },
      // { key: 'automation', label: 'WhatsApp Logs & Auto', href: 'invoices.html', pill: '', pillCls: '', dot: true, icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' }
    ];

    const shell = document.getElementById('appShell');
    if (!shell) return;
    const mainContentHtml = shell.innerHTML;
    const adminInfo = cfg.admin || {};

    const sidebarHtml = `
      <aside class="sidebar">
        <div>
          <div class="brand-box">
            <div class="brand-badge">${adminInfo.initials || 'IF'}</div>
            <div>
              <div class="brand-title">${cfg.brandName || 'InvoiceFlow.pro'}</div>
              <div class="brand-sub">${cfg.brandSub || 'DIGITAL WHOPPER CMS'}</div>
            </div>
          </div>
          <div class="nav-section-label">MAIN WORKSPACE</div>
          <nav class="nav-list">
            ${navItems.map(item => `
              <a href="${item.href}" class="nav-link ${activeKey === item.key ? 'active' : ''}">
                <span class="nav-link-left">
                  <svg viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
                  <span>${item.label}</span>
                </span>
                ${item.pill ? `<span class="nav-pill ${item.pillCls}" data-nav-pill="${item.key}">${item.pill}</span>` : ''}
                ${item.dot ? `<span class="nav-dot-green"></span>` : ''}
              </a>
            `).join('')}
          </nav>
        </div>

        <div class="sidebar-footer">
          <div class="sync-card">
            <div class="sync-card-head">
              <div class="sync-icon-box">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"/></svg>
              </div>
              <div>
                <div class="sync-title">Invoice Sync Active</div>
                <div class="sync-sub">Direct WhatsApp Dispatch</div>
              </div>
            </div>
            <p class="sync-desc">1-click WhatsApp opens direct chat with pre-typed invoice &amp; offer messages.</p>
            <a href="invoices.html" class="btn btn-outline btn-sm" style="width:100%;">Manage Automation</a>
          </div>
        </div>
      </aside>
    `;

   const topbarHtml = `
      <header class="topbar">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <button type="button" class="sidebar-toggle-btn no-print" onclick="toggleSidebarCollapse()" title="Toggle Sidebar" aria-label="Toggle Sidebar">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <div style="min-width:0;">
            <h1 class="page-heading">${title || ''}</h1>
            ${subtitle ? `<p class="page-sub">${subtitle}</p>` : ''}
          </div>
        </div>
        <div class="topbar-actions no-print">
         <!-- <span class="status-pill-live">${cfg.autoReminderLabel || 'Auto-Reminder: ON (9:00 AM)'}</span>-->
        <!--  <a href="create-offer.html" class="btn btn-outline btn-sm">Offer Letter</a> -->
          <a href="create-invoice.html" class="btn btn-sm">+ New Invoice</a>
          <button type="button" class="btn btn-outline btn-sm" onclick="logoutAdmin()">Logout</button>
          <div class="user-chip">
            <div class="user-avatar">${adminInfo.initials || 'DW'}</div>
            <div class="user-meta">
              <div class="user-name">${adminInfo.displayName || 'Digital Whopper'}</div>
              <div class="user-role">${adminInfo.roleLabel || 'Admin Owner'}</div>
            </div>
          </div>
        </div>
      </header>
    `;

    const mobileHtml = `
      <div id="mobileDrawerBackdrop" class="mobile-drawer-backdrop" onclick="toggleMobileDrawer()"></div>
      <div id="mobileMoreDrawer" class="mobile-drawer">
        <!-- <a href="create-offer.html" class="nav-link ${activeKey === 'create-offer' ? 'active' : ''}"><span class="nav-link-left"><span>Generate Offer Letter</span></span></a>-->
        <!-- <a href="offers.html" class="nav-link ${activeKey === 'offers' ? 'active' : ''}"><span class="nav-link-left"><span>All Offer Letters</span></span></a>-->
        <a href="clients.html" class="nav-link ${activeKey === 'clients' ? 'active' : ''}"><span class="nav-link-left"><span>All Clients</span></span></a>
        <button type="button" class="btn btn-outline btn-sm" onclick="logoutAdmin()">Logout (${adminInfo.username || 'admin'})</button>
      </div>
      <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
        <a href="index.html" class="mobile-nav-btn ${activeKey === 'dashboard' ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>
          <span>Home</span>
        </a>
        <a href="create-invoice.html" class="mobile-nav-btn ${activeKey === 'create-invoice' ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>
          <span>Invoice</span>
        </a>
        <a href="invoices.html" class="mobile-nav-btn ${activeKey === 'invoices' ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
          <span>Dues</span>
        </a>
        <a href="offers.html" class="mobile-nav-btn ${activeKey === 'offers' ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10"/></svg>
          <span>Offers</span>
        </a>
        <button type="button" class="mobile-nav-btn" onclick="toggleMobileDrawer()" aria-label="More Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
          <span>More</span>
        </button>
      </nav>
    `;

    shell.innerHTML = `
      ${sidebarHtml}
      <div class="main-area">
        ${topbarHtml}
        <main class="content-container">
          ${mainContentHtml}
        </main>
      </div>
      ${mobileHtml}
    `;
  };
})();