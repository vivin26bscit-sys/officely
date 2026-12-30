/* Officely — SPA Shell, Executive Dashboard, Router & Command Palette */
(function (O) {
  O.views = O.views || {};
  let currentRoute = 'dashboard';

  /* Executive Overview Dashboard */
  O.views['dashboard'] = function (main) {
    const s = O.state;
    const taxPaid = s.taxes.filter((t) => t.status === 'Paid').reduce((a, b) => a + b.amount, 0) +
                    s.waterBills.filter((w) => w.status === 'Paid').reduce((a, b) => a + b.amount, 0);
    const activeGrv = s.grievances.filter((g) => g.status !== 'Resolved').length;
    const issuedDocs = s.certificates.filter((c) => c.status === 'Issued').length +
                       s.birthCerts.filter((b) => b.status === 'Issued').length +
                       s.drivingLicences.filter((d) => d.status === 'Issued').length;
    const avgRating = (s.feedbacks.reduce((a, b) => a + b.rating, 0) / Math.max(1, s.feedbacks.length)).toFixed(1);

    const statusSegments = [
      { label: 'Issued / Resolved', value: issuedDocs + s.grievances.filter((g) => g.status === 'Resolved').length, color: '#0f766e' },
      { label: 'In Progress / Review', value: s.grievances.filter((g) => g.status === 'In Progress').length + s.certificates.filter((c) => c.status === 'Under Review' || c.status === 'Submitted').length, color: '#0f62fe' },
      { label: 'Escalated / Overdue', value: s.grievances.filter((g) => g.status === 'Escalated').length + s.taxes.filter((t) => t.status === 'Overdue').length, color: '#dc2626' }
    ];

    const serviceLoad = [
      { label: 'Certificates (#04)', value: s.certificates.length, color: '#0f62fe' },
      { label: 'Grievances (#03)', value: s.grievances.length, color: '#dc2626' },
      { label: 'Service Requests (#11)', value: s.serviceRequests.length, color: '#d97706' },
      { label: 'Appointments (#06)', value: s.appointments.length, color: '#0f766e' },
      { label: 'Tax & Water Bills (#10/#21)', value: s.taxes.length + s.waterBills.length, color: '#6d28d9' },
      { label: 'Land & Property (#17/#22)', value: s.landRecords.length + s.properties.length, color: '#0369a1' }
    ];

    const allModules = O.MODULES.filter((m) => m.id !== 'dashboard').sort((a, b) => Number(a.num) - Number(b.num));

    main.innerHTML = `
      <section class="page-hero">
        <div>
          <span class="hero-eyebrow">Smart Governance Command Center</span>
          <h2>Welcome to Officely — Unified E-Governance Portal</h2>
          <p>Access all 25 integrated government office directories, digital certificates, tax &amp; utility portals, grievance redressal, land/property records, welfare schemes, and live smart-office operations from one responsive workspace.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-hero" onclick="Officely.navigate('certificate-applications')">${O.icon('award', 15)} Apply Certificate</button>
          <button class="btn btn-hero-ghost" onclick="Officely.navigate('grievance-registration')">${O.icon('megaphone', 15)} File Grievance</button>
          <button class="btn btn-hero-ghost" onclick="Officely.navigate('document-verification')">${O.icon('shieldCheck', 15)} Verify Doc</button>
        </div>
      </section>

      <div class="kpi-grid">
        <div class="kpi-card" style="cursor:pointer" onclick="Officely.navigate('office-directory')">
          <div class="kpi-top"><span class="kpi-label">Active Govt Offices</span><span class="kpi-icon">${O.icon('building', 15)}</span></div>
          <div class="kpi-value">${s.offices.length}</div>
          <div class="kpi-sub">${s.employees.length} officials in directory</div>
        </div>
        <div class="kpi-card" style="cursor:pointer" onclick="Officely.navigate('certificate-applications')">
          <div class="kpi-top"><span class="kpi-label">Verified Docs Issued</span><span class="kpi-icon success">${O.icon('shieldCheck', 15)}</span></div>
          <div class="kpi-value">${issuedDocs}</div>
          <div class="kpi-sub">Certificates, Birth &amp; Driving Licences</div>
        </div>
        <div class="kpi-card" style="cursor:pointer" onclick="Officely.navigate('complaint-tracking')">
          <div class="kpi-top"><span class="kpi-label">Open Grievances</span><span class="kpi-icon danger">${O.icon('megaphone', 15)}</span></div>
          <div class="kpi-value">${activeGrv}</div>
          <div class="kpi-sub">${s.serviceRequests.filter((r) => r.status !== 'Completed').length} civic service requests active</div>
        </div>
        <div class="kpi-card" style="cursor:pointer" onclick="Officely.navigate('tax-payment')">
          <div class="kpi-top"><span class="kpi-label">Digital Revenue</span><span class="kpi-icon purple">${O.icon('wallet', 15)}</span></div>
          <div class="kpi-value">${O.currency(taxPaid)}</div>
          <div class="kpi-sub">Tax + Water receipts collected</div>
        </div>
        <div class="kpi-card" style="cursor:pointer" onclick="Officely.navigate('feedback-system')">
          <div class="kpi-top"><span class="kpi-label">Citizen CSAT Score</span><span class="kpi-icon warning">${O.icon('star', 15)}</span></div>
          <div class="kpi-value">${avgRating} / 5</div>
          <div class="kpi-sub">${s.feedbacks.length} verified citizen ratings</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card mb-0">
          <div class="card-header"><div><h3>Live Portal Case Volume</h3><p>Active records tracked across major citizen systems</p></div></div>
          <div class="card-inner">${O.barChartSvg(serviceLoad)}</div>
        </div>
        <div class="card mb-0">
          <div class="card-header"><div><h3>SLA &amp; Resolution Snapshot</h3><p>Cross-department status distribution</p></div><button class="btn btn-secondary btn-xs" onclick="Officely.navigate('smart-office')">Smart Office →</button></div>
          <div class="card-inner">
            ${O.donutChartSvg(statusSegments, String(statusSegments.reduce((a, b) => a + b.value, 0)), 'tracked items')}
            <div class="divider"></div>
            <div class="text-xs fw-700 mb-2">RECENT SYSTEM ACTIVITY</div>
            <div class="feed-list">
              ${s.activity.slice(0, 4).map((a) => `
                <div class="feed-item" style="cursor:pointer" onclick="Officely.navigate('${O.esc(a.route)}')">
                  <span class="feed-dot"></span>
                  <div><div class="feed-title">${O.esc(a.text)}</div><div class="feed-time">${O.esc(a.time)}</div></div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="card mt-4">
        <div class="card-header">
          <div><h3>All 25 Integrated E-Governance Systems</h3><p>Click any tile to launch its interactive portal, forms, filters, and print-ready extracts</p></div>
          <span class="badge badge-primary">25 / 25 Active</span>
        </div>
        <div class="card-inner">
          <div class="module-launcher">
            ${allModules.map((m) => `
              <button type="button" class="launch-tile" onclick="Officely.navigate('${m.id}')">
                <span class="launch-tile-icon">${O.icon(m.icon, 16)}</span>
                <div>
                  <strong>${O.esc(m.num)}. ${O.esc(m.short)}</strong>
                  <span>${O.esc(m.group)}</span>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  };

  /* Sidebar Builder */
  function buildSidebar(filterText) {
    const nav = document.getElementById('sidebarNav');
    const q = (filterText || '').trim().toLowerCase();
    const groups = [];
    O.MODULES.forEach((m) => {
      if (q && !(m.title + ' ' + m.short + ' ' + m.group + ' ' + m.num).toLowerCase().includes(q)) return;
      let g = groups.find((x) => x.name === m.group);
      if (!g) { g = { name: m.group, items: [] }; groups.push(g); }
      g.items.push(m);
    });

    nav.innerHTML = groups.map((g) => `
      <div class="nav-group">
        <div class="nav-group-label">${O.esc(g.name)}</div>
        ${g.items.map((m) => `
          <button type="button" class="nav-item ${m.id === currentRoute ? 'active' : ''}" data-route="${m.id}" title="${O.esc(m.title)}">
            ${O.icon(m.icon, 16)}
            <span class="nav-label">${O.esc(m.short)}</span>
            ${m.num !== '00' ? `<span class="nav-num">${m.num}</span>` : ''}
          </button>
        `).join('')}
      </div>
    `).join('') || '<div class="empty-state text-xs">No matching modules.</div>';

    nav.querySelectorAll('[data-route]').forEach((btn) => {
      btn.onclick = () => O.navigate(btn.dataset.route);
    });
  }

  /* Navigation & Render */
  O.navigate = function (route) {
    if (!O.MODULE_MAP[route]) route = 'dashboard';
    currentRoute = route;
    if (window.location.hash !== '#' + route) {
      try { history.replaceState(null, '', '#' + route); } catch (e) { window.location.hash = route; }
    }
    closeMobileSidebar();
    O.render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  O.render = function () {
    const mod = O.MODULE_MAP[currentRoute] || O.MODULE_MAP.dashboard;
    document.getElementById('topbarCategory').textContent = mod.group;
    document.getElementById('topbarTitle').textContent = mod.short;
    document.title = `${mod.short} — Officely E-Governance Portal`;

    const role = O.state.role;
    document.querySelectorAll('.role-btn').forEach((b) => b.classList.toggle('active', b.dataset.role === role));
    const pill = document.getElementById('rolePill');
    pill.textContent = role === 'officer' ? 'Officer (Admin) View' : 'Citizen View';
    pill.className = 'badge desktop-only ' + (role === 'officer' ? 'badge-warning' : 'badge-info');

    buildSidebar(document.getElementById('sidebarFilter').value);

    const main = document.getElementById('appMain');
    const viewFn = O.views[currentRoute];
    if (typeof viewFn === 'function') viewFn(main);
    else main.innerHTML = `<div class="card"><div class="empty-state"><strong>Module Loading Error</strong>Could not find view handler for ${O.esc(currentRoute)}.</div></div>`;
  };

  /* Mobile Sidebar */
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('open');
  }

  /* Command Palette / Global Cross-Module Search */
  function openPalette() {
    const overlay = document.getElementById('paletteOverlay');
    const input = document.getElementById('paletteInput');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    input.value = '';
    renderPaletteResults('');
    setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    const overlay = document.getElementById('paletteOverlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }

  function renderPaletteResults(query) {
    const res = document.getElementById('paletteResults');
    const q = query.trim().toLowerCase();
    const s = O.state;

    const modHits = O.MODULES.filter((m) => !q || (m.title + ' ' + m.short + ' ' + m.desc + ' ' + m.num).toLowerCase().includes(q)).slice(0, q ? 12 : 8);

    const recordHits = [];
    if (q.length >= 2) {
      const scan = [
        [s.grievances, 'complaint-tracking', 'Grievance', (x) => x.id + ' — ' + x.subject],
        [s.certificates, 'certificate-applications', 'Certificate', (x) => x.id + ' — ' + x.type + ' (' + x.applicant + ')'],
        [s.offices, 'office-directory', 'Office', (x) => x.name + ' (' + x.zone + ')'],
        [s.taxes, 'tax-payment', 'Tax Bill', (x) => x.id + ' — ' + x.taxpayer],
        [s.landRecords, 'land-records', 'Land Record', (x) => x.pattaNo + ' / ' + x.surveyNo + ' — ' + x.owner],
        [s.drivingLicences, 'driving-licence', 'Driving Licence', (x) => x.id + ' — ' + x.applicant],
        [s.birthCerts, 'birth-certificate', 'Birth Cert', (x) => x.id + ' — ' + x.childName],
        [s.rationCards, 'ration-card', 'Ration Card', (x) => x.id + ' — ' + x.holder],
        [s.pensions, 'pension-tracker', 'Pension', (x) => x.id + ' — ' + x.name],
        [s.hospitals, 'hospital-directory', 'Hospital', (x) => x.name]
      ];
      scan.forEach(([arr, route, kind, fmt]) => {
        arr.forEach((item) => {
          const text = fmt(item);
          if (text.toLowerCase().includes(q)) recordHits.push({ route, kind, text, id: item.id });
        });
      });
    }

    res.innerHTML = `
      <div class="palette-section">Modules (${modHits.length})</div>
      ${modHits.map((m) => `
        <button type="button" class="palette-item" data-pal-route="${m.id}">
          <div><strong>${O.esc(m.num)}. ${O.esc(m.title)}</strong><span>${O.esc(m.group)}</span></div>
          <span class="badge badge-neutral">Open</span>
        </button>
      `).join('')}
      ${recordHits.length ? `
        <div class="palette-section">Matching Records (${recordHits.slice(0, 10).length})</div>
        ${recordHits.slice(0, 10).map((r) => `
          <button type="button" class="palette-item" data-pal-route="${r.route}" data-pal-id="${O.esc(r.id)}">
            <div><strong>${O.esc(r.text)}</strong><span>${O.esc(r.kind)}</span></div>
            <span class="badge badge-info">Jump</span>
          </button>
        `).join('')}
      ` : ''}
    `;

    res.querySelectorAll('[data-pal-route]').forEach((b) => {
      b.onclick = () => {
        if (b.dataset.palRoute === 'complaint-tracking' && b.dataset.palId) O.tempQuery = b.dataset.palId;
        closePalette();
        O.navigate(b.dataset.palRoute);
      };
    });
  }

  /* Theme toggle */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('officely_theme', theme); } catch (e) {}
    const iconWrap = document.getElementById('themeIcon');
    if (iconWrap) iconWrap.outerHTML = theme === 'dark'
      ? '<svg id="themeIcon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg id="themeIcon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  /* Boot */
  function init() {
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem('officely_theme') || 'light'; } catch (e) {}
    setTheme(savedTheme);

    document.getElementById('themeToggle').onclick = () => {
      const cur = document.documentElement.getAttribute('data-theme');
      setTheme(cur === 'dark' ? 'light' : 'dark');
    };

    document.getElementById('menuToggle').onclick = () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarBackdrop').classList.add('open');
    };
    document.getElementById('sidebarClose').onclick = closeMobileSidebar;
    document.getElementById('sidebarBackdrop').onclick = closeMobileSidebar;

    document.querySelectorAll('.brand-btn').forEach((b) => b.onclick = () => O.navigate(b.dataset.route));
    document.getElementById('sidebarFilter').oninput = (e) => buildSidebar(e.target.value);

    document.querySelectorAll('.role-btn').forEach((btn) => {
      btn.onclick = () => {
        O.state.role = btn.dataset.role;
        O.save();
        O.toast(`Switched to ${btn.dataset.role === 'officer' ? 'Officer (Admin)' : 'Citizen'} mode.`, 'info');
        O.render();
      };
    });

    document.getElementById('exportAllBtn').onclick = () => {
      const blob = new Blob([JSON.stringify(O.state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'officely-backup-' + O.today() + '.json'; a.click();
      URL.revokeObjectURL(url);
      O.toast('Full portal state exported as JSON.', 'success');
    };

    document.getElementById('resetDataBtn').onclick = () => {
      O.openModal({
        title: 'Reset All Demo Data?',
        body: '<p class="text-sm mb-0">This will restore all 25 modules to their original seeded sample records. Any local changes you made will be cleared.</p>',
        footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-danger" id="confirmReset">Reset Everything</button>`,
        onMount: (body, footer) => {
          footer.querySelector('#confirmReset').onclick = () => { O.closeModal(); O.resetData(); };
        }
      });
    };

    document.getElementById('notifBtn').onclick = () => {
      const s = O.state;
      const alerts = [];
      const escG = s.grievances.filter((g) => g.status === 'Escalated');
      if (escG.length) alerts.push({ title: `${escG.length} escalated grievance(s) awaiting priority action`, route: 'complaint-tracking', badge: 'Urgent', cls: 'badge-danger' });
      const ovTax = s.taxes.filter((t) => t.status === 'Overdue');
      if (ovTax.length) alerts.push({ title: `${ovTax.length} overdue tax assessment(s) with penalty`, route: 'tax-payment', badge: 'Overdue', cls: 'badge-warning' });
      const dlcDue = s.pensions.filter((p) => p.dlcStatus !== 'Verified');
      if (dlcDue.length) alerts.push({ title: `${dlcDue.length} pension Digital Life Certificate(s) require renewal`, route: 'pension-tracker', badge: 'Action', cls: 'badge-warning' });
      const pendC = s.certificates.filter((c) => c.status !== 'Issued');
      if (pendC.length) alerts.push({ title: `${pendC.length} digital certificate application(s) in queue`, route: 'certificate-applications', badge: 'Pending', cls: 'badge-info' });

      O.openModal({
        title: 'System Alerts & Action Queue',
        subtitle: 'Live cross-module notifications',
        body: alerts.map((a) => `
          <div class="flex-between" style="padding:10px 0;border-bottom:1px solid var(--border)">
            <div><span class="badge ${a.cls} mb-2">${a.badge}</span><div class="text-sm fw-600">${O.esc(a.title)}</div></div>
            <button class="btn btn-secondary btn-xs" data-alert-go="${a.route}">Open</button>
          </div>
        `).join('') || '<div class="empty-state">All clear! No pending alerts.</div>',
        onMount: (body) => {
          body.querySelectorAll('[data-alert-go]').forEach((b) => b.onclick = () => { O.closeModal(); O.navigate(b.dataset.alertGo); });
        }
      });
    };

    // Modal close bindings
    document.getElementById('modalCloseBtn').onclick = O.closeModal;
    document.getElementById('modalOverlay').onclick = (e) => {
      if (e.target.id === 'modalOverlay' || e.target.closest('[data-modal-close]')) O.closeModal();
    };

    // Command palette bindings
    document.getElementById('globalSearchBtn').onclick = openPalette;
    document.getElementById('paletteCloseBtn').onclick = closePalette;
    document.getElementById('paletteOverlay').onclick = (e) => { if (e.target.id === 'paletteOverlay') closePalette(); };
    document.getElementById('paletteInput').oninput = (e) => renderPaletteResults(e.target.value);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openPalette();
      } else if (e.key === 'Escape') {
        closePalette();
        O.closeModal();
      }
    });

    // Initial route from hash
    const hashRoute = window.location.hash.replace('#', '');
    currentRoute = O.MODULE_MAP[hashRoute] ? hashRoute : 'dashboard';
    window.addEventListener('hashchange', () => {
      const r = window.location.hash.replace('#', '');
      if (O.MODULE_MAP[r] && r !== currentRoute) {
        currentRoute = r;
        O.render();
      }
    });

    O.render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})(window.Officely = window.Officely || {});
