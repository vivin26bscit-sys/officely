/* Officely — LocalStorage State Store, Helpers, Modals, Receipts & Toasts */
(function (O) {
  const STORAGE_KEY = 'officely_portal_state_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const seed = O.seedData();
        // Merge any missing top-level keys gracefully
        return Object.assign(seed, parsed, {
          smartOffice: Object.assign(seed.smartOffice, parsed.smartOffice || {})
        });
      }
    } catch (e) {
      console.warn('Officely state reset:', e);
    }
    return O.seedData();
  }

  O.state = loadState();

  O.save = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(O.state));
    } catch (e) {
      console.warn('Storage write skipped:', e);
    }
  };

  O.resetData = function () {
    O.state = O.seedData();
    O.save();
    O.toast('All 25 modules reset to fresh demo data.', 'warning');
    O.render();
  };

  O.logActivity = function (text, route) {
    O.state.activity.unshift({
      id: 'ACT-' + Date.now(),
      text: text,
      time: 'Just now',
      route: route || 'dashboard'
    });
    O.state.activity = O.state.activity.slice(0, 18);
    O.save();
  };

  O.genId = function (prefix) {
    return prefix + '-' + Math.floor(1000 + Math.random() * 8999);
  };

  O.genHash = function (tag) {
    const hex = () => Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0');
    return 'SHA256-' + (tag || hex()) + '-' + hex() + '-' + hex();
  };

  O.today = function () {
    return new Date().toISOString().slice(0, 10);
  };

  O.currency = function (n) {
    const num = Number(n) || 0;
    return '₹' + num.toLocaleString('en-IN');
  };

  O.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  O.statusBadge = function (status) {
    const s = String(status || '').toLowerCase();
    let cls = 'badge-neutral';
    if (/(issued|paid|resolved|completed|verified|approved|active|clear|open|credited|disbursed|shortlisted|available|checked in)/.test(s)) cls = 'badge-success';
    else if (/(pending|review|progress|assigned|scheduled|due soon|queued|requested|closing|break|reserved|occupied|dispatched)/.test(s)) cls = 'badge-warning';
    else if (/(overdue|escalated|expired|rejected|hold|cancelled|high|near cap|mortgage)/.test(s)) cls = 'badge-danger';
    else if (/(submitted|registered|confirmed|on field|in meeting|on duty)/.test(s)) cls = 'badge-info';
    if (s === 'on duty') cls = 'badge-success';
    return `<span class="badge ${cls}">${O.esc(status)}</span>`;
  };

  O.toast = function (message, type) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  };

  /* Modal Manager */
  O.openModal = function (opts) {
    const overlay = document.getElementById('modalOverlay');
    const dialog = overlay.querySelector('.modal-dialog');
    dialog.classList.toggle('wide', Boolean(opts.wide));
    document.getElementById('modalTitle').textContent = opts.title || '';
    document.getElementById('modalSubtitle').textContent = opts.subtitle || '';
    document.getElementById('modalBody').innerHTML = opts.body || '';
    const footer = document.getElementById('modalFooter');
    if (opts.footer !== undefined) {
      footer.innerHTML = opts.footer;
    } else {
      footer.innerHTML = '<button type="button" class="btn btn-secondary" data-modal-close>Close</button>';
    }
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    if (typeof opts.onMount === 'function') opts.onMount(document.getElementById('modalBody'), footer);
  };

  O.closeModal = function () {
    const overlay = document.getElementById('modalOverlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  };

  /* Export CSV helper */
  O.exportCSV = function (filename, rows) {
    if (!rows || !rows.length) {
      O.toast('No records to export.', 'warning');
      return;
    }
    const headers = Object.keys(rows[0]).filter((k) => typeof rows[0][k] !== 'object');
    const csv = [
      headers.join(','),
      ...rows.map((r) => headers.map((h) => `"${String(r[h] == null ? '' : r[h]).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    O.toast('Exported ' + filename, 'success');
  };

  /* Deterministic SVG QR-style matrix for digital verification */
  O.qrSvg = function (seedText, size) {
    const s = size || 72;
    const cells = 15;
    let hash = 2166136261;
    const str = String(seedText || 'OFFICELY');
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    let rects = '';
    const unit = s / cells;
    function finder(x0, y0) {
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const border = r === 0 || r === 4 || c === 0 || c === 4;
          const center = r === 2 && c === 2;
          if (border || center) {
            rects += `<rect x="${(x0 + c) * unit}" y="${(y0 + r) * unit}" width="${unit}" height="${unit}" fill="#0f172a"/>`;
          }
        }
      }
    }
    finder(0, 0);
    finder(cells - 5, 0);
    finder(0, cells - 5);
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const inFinder = (r < 6 && c < 6) || (r < 6 && c >= cells - 6) || (r >= cells - 6 && c < 6);
        if (inFinder) continue;
        const bit = ((hash >>> ((r * cells + c) % 28)) ^ (r * 7 + c * 13)) & 1;
        if (bit) rects += `<rect x="${c * unit}" y="${r * unit}" width="${unit}" height="${unit}" fill="#0f172a"/>`;
      }
    }
    return `<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" style="background:#fff;padding:4px;border:1px solid #cbd5e1;border-radius:6px" aria-label="Verification QR Code">${rects}</svg>`;
  };

  /* Printable Official Certificate / Receipt Modal */
  O.showOfficialDoc = function (opts) {
    const rowsHtml = (opts.fields || []).map((f) => `
      <div class="doc-row">
        <span>${O.esc(f.label)}</span>
        <strong>${O.esc(f.value)}</strong>
      </div>
    `).join('');

    O.openModal({
      wide: true,
      title: opts.modalTitle || 'Official Digital Document',
      subtitle: 'Print-ready verified extract generated by Officely',
      body: `
        <div class="official-doc">
          <div class="official-doc-head">
            <div>
              <h3>${O.esc(opts.heading)}</h3>
              <p>${O.esc(opts.subheading || 'Government Digital Services & Smart Office Authority • Officely Portal')}</p>
            </div>
            <div class="official-seal">${O.esc(opts.seal || 'DIGITALLY VERIFIED')}</div>
          </div>
          <div class="doc-grid">${rowsHtml}</div>
          ${opts.note ? `<p style="font-size:12px;color:#334155;background:#f1f5f9;padding:9px 12px;border-radius:6px;margin:0 0 14px">${O.esc(opts.note)}</p>` : ''}
          <div class="official-doc-foot">
            <div>
              <div><strong>Document ID:</strong> <span class="mono">${O.esc(opts.docId)}</span></div>
              <div><strong>Verification Hash:</strong> <span class="mono">${O.esc(opts.hash || 'PENDING')}</span></div>
              <div><strong>Generated On:</strong> ${O.esc(new Date().toLocaleString('en-IN'))}</div>
            </div>
            ${O.qrSvg(opts.docId + '|' + (opts.hash || ''), 68)}
          </div>
        </div>
      `,
      footer: `
        <button type="button" class="btn btn-secondary" data-modal-close>Close</button>
        <button type="button" class="btn btn-primary" onclick="window.print()">${O.icon('printer', 15)} Print / Save PDF</button>
      `
    });
  };

  /* Module Header Helper */
  O.moduleHeader = function (modId, actionsHtml) {
    const m = O.MODULE_MAP[modId];
    return `
      <div class="module-header">
        <div>
          <h2><span class="module-id-pill">#${O.esc(m.num)}</span> ${O.esc(m.title)}</h2>
          <p>${O.esc(m.desc)}</p>
        </div>
        <div class="module-actions">${actionsHtml || ''}</div>
      </div>
    `;
  };

  /* Cross-module lookup for Document Verification System (#08) */
  O.verifyLookup = function (query) {
    const q = String(query || '').trim().toUpperCase();
    if (!q) return null;
    const s = O.state;
    const checks = [
      { list: s.certificates, kind: 'Digital Certificate', match: (r) => r.id.toUpperCase() === q || (r.hash || '').toUpperCase() === q, map: (r) => ({ id: r.id, title: r.type, owner: r.applicant, status: r.status, hash: r.hash, issuer: r.verifier, date: r.date }) },
      { list: s.birthCerts, kind: 'Birth Certificate', match: (r) => r.id.toUpperCase() === q || (r.hash || '').toUpperCase() === q, map: (r) => ({ id: r.id, title: 'Digital Birth Certificate', owner: r.childName, status: r.status, hash: r.hash, issuer: 'Municipal Registrar', date: r.regDate }) },
      { list: s.landRecords, kind: 'Land Record (Patta)', match: (r) => r.id.toUpperCase() === q || r.pattaNo.toUpperCase() === q || (r.hash || '').toUpperCase() === q, map: (r) => ({ id: r.id, title: 'Survey ' + r.surveyNo + ' (' + r.village + ')', owner: r.owner, status: r.mutationStatus, hash: r.hash, issuer: r.taluk, date: O.today() }) },
      { list: s.properties, kind: 'Property Record', match: (r) => r.id.toUpperCase() === q || r.holdingNo.toUpperCase() === q || (r.hash || '').toUpperCase() === q, map: (r) => ({ id: r.id, title: r.type + ' — ' + r.holdingNo, owner: r.owner, status: r.taxStatus, hash: r.hash, issuer: 'Sub-Registrar / Municipal', date: O.today() }) },
      { list: s.drivingLicences, kind: 'Driving Licence', match: (r) => r.id.toUpperCase() === q || (r.hash || '').toUpperCase() === q, map: (r) => ({ id: r.id, title: r.appType + ' (' + r.classes.join(', ') + ')', owner: r.applicant, status: r.status, hash: r.hash, issuer: r.rto, date: r.testDate }) },
      { list: s.rationCards, kind: 'Ration Card (PDS)', match: (r) => r.id.toUpperCase() === q, map: (r) => ({ id: r.id, title: r.type, owner: r.holder, status: r.status, hash: 'PDS-VERIFIED-' + r.shopCode, issuer: 'Civil Supplies Dept', date: 'Active' }) },
      { list: s.pensions, kind: 'Pension Order (PPO)', match: (r) => r.id.toUpperCase() === q, map: (r) => ({ id: r.id, title: r.type, owner: r.name, status: r.status, hash: 'DLC-' + r.dlcStatus.toUpperCase(), issuer: 'District Treasury Hub', date: r.lastPaid }) }
    ];
    for (const c of checks) {
      const hit = (c.list || []).find(c.match);
      if (hit) return Object.assign({ kind: c.kind }, c.map(hit));
    }
    return null;
  };

  O.clone = clone;
})(window.Officely = window.Officely || {});
