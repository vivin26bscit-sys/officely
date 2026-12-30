/* Officely — Core Modules (#01 to #09) */
(function (O) {
  O.views = O.views || {};

  /* #01 — Government Office Directory Management System */
  O.views['office-directory'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';
    let q = '', zone = 'All', type = 'All';

    function draw() {
      const filtered = s.offices.filter((o) => {
        const mQ = !q || (o.name + ' ' + o.head + ' ' + o.address + ' ' + o.services.join(' ')).toLowerCase().includes(q.toLowerCase());
        const mZ = zone === 'All' || o.zone === zone;
        const mT = type === 'All' || o.type === type;
        return mQ && mZ && mT;
      });
      const types = ['All', ...new Set(s.offices.map((x) => x.type))];
      const zones = ['All', ...new Set(s.offices.map((x) => x.zone))];

      main.innerHTML = `
        ${O.moduleHeader('office-directory', `
          <button class="btn btn-secondary" id="expOffBtn">${O.icon('download', 15)} Export CSV</button>
          <button class="btn btn-primary" id="addOffBtn">${O.icon('plus', 15)} Add Office</button>
        `)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Registered Offices</span><span class="kpi-icon">${O.icon('building', 15)}</span></div><div class="kpi-value">${s.offices.length}</div><div class="kpi-sub">Across 5 civic zones</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Service Counters</span><span class="kpi-icon success">${O.icon('layers', 15)}</span></div><div class="kpi-value">${s.offices.reduce((a, b) => a + (Number(b.counters) || 0), 0)}</div><div class="kpi-sub">Citizen-facing desks</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Open Saturdays</span><span class="kpi-icon warning">${O.icon('calendar', 15)}</span></div><div class="kpi-value">${s.offices.filter((o) => o.openDays.includes('Sat')).length}</div><div class="kpi-sub">Extended weekend hubs</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Office Categories</span><span class="kpi-icon purple">${O.icon('mapPin', 15)}</span></div><div class="kpi-value">${types.length - 1}</div><div class="kpi-sub">Revenue, Municipal, RTO & more</div></div>
        </div>
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="offQ" value="${O.esc(q)}" placeholder="Search office, head officer, service, address..."></div>
          <select class="select" id="offZone">${zones.map((z) => `<option ${z === zone ? 'selected' : ''}>${O.esc(z)}</option>`).join('')}</select>
          <select class="select" id="offType">${types.map((t) => `<option ${t === type ? 'selected' : ''}>${O.esc(t)}</option>`).join('')}</select>
        </div>
        <div class="grid-cards">
          ${filtered.length ? filtered.map((o) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div>
                  <span class="badge badge-primary mb-2">${O.esc(o.type)}</span>
                  <h3 class="entity-card-title">${O.esc(o.name)}</h3>
                </div>
                <span class="mono text-xs text-muted">${O.esc(o.id)}</span>
              </div>
              <div class="entity-card-meta">
                <span><strong>Head:</strong> ${O.esc(o.head)}</span>
                <span><strong>Zone:</strong> ${O.esc(o.zone)} (${O.esc(o.pincode)})</span>
                <span><strong>Hours:</strong> ${O.esc(o.hours)} (${O.esc(o.openDays)})</span>
                <span><strong>Phone:</strong> ${O.esc(o.phone)}</span>
              </div>
              <div class="chip-list">${o.services.slice(0, 4).map((sv) => `<span class="badge badge-neutral">${O.esc(sv)}</span>`).join('')}</div>
              <div class="entity-card-foot">
                <span class="text-xs text-muted">${o.counters} counters</span>
                <div class="btn-group">
                  <button class="btn btn-secondary btn-xs" data-view-off="${O.esc(o.id)}">Details</button>
                  <button class="btn btn-primary btn-xs" data-book-off="${O.esc(o.name)}">Book</button>
                  ${isOfficer ? `<button class="btn btn-ghost btn-xs danger-text" data-del-off="${O.esc(o.id)}">Delete</button>` : ''}
                </div>
              </div>
            </div>
          `).join('') : '<div class="card"><div class="empty-state"><strong>No matching offices</strong>Try adjusting zone or category filters.</div></div>'}
        </div>
      `;

      main.querySelector('#offQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#offQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelector('#offZone').onchange = (e) => { zone = e.target.value; draw(); };
      main.querySelector('#offType').onchange = (e) => { type = e.target.value; draw(); };
      main.querySelector('#expOffBtn').onclick = () => O.exportCSV('officely-offices.csv', filtered);
      main.querySelector('#addOffBtn').onclick = openAddOffice;
      main.querySelectorAll('[data-view-off]').forEach((b) => b.onclick = () => viewOffice(b.dataset.viewOff));
      main.querySelectorAll('[data-book-off]').forEach((b) => b.onclick = () => O.navigate('appointment-booking'));
      main.querySelectorAll('[data-del-off]').forEach((b) => b.onclick = () => {
        s.offices = s.offices.filter((x) => x.id !== b.dataset.delOff);
        O.save(); O.toast('Office removed from directory.', 'warning'); draw();
      });
    }

    function viewOffice(id) {
      const o = s.offices.find((x) => x.id === id);
      if (!o) return;
      O.openModal({
        title: o.name,
        subtitle: `${o.type} • ${o.zone} Zone • ${o.id}`,
        body: `
          <div class="doc-grid">
            <div class="doc-row"><span>Head Officer</span><strong>${O.esc(o.head)}</strong></div>
            <div class="doc-row"><span>Phone / Email</span><strong>${O.esc(o.phone)} • ${O.esc(o.email)}</strong></div>
            <div class="doc-row"><span>Address</span><strong>${O.esc(o.address)} - ${O.esc(o.pincode)}</strong></div>
            <div class="doc-row"><span>Working Hours</span><strong>${O.esc(o.hours)} (${O.esc(o.openDays)})</strong></div>
            <div class="doc-row"><span>Active Counters</span><strong>${o.counters}</strong></div>
            <div class="doc-row"><span>Map Coordinates</span><strong>Zone ${O.esc(o.zone)} (${o.x}%, ${o.y}%)</strong></div>
          </div>
          <div class="divider"></div>
          <div class="fw-600 mb-2">Available Public Services</div>
          <div class="chip-list">${o.services.map((sv) => `<span class="badge badge-info">${O.esc(sv)}</span>`).join('')}</div>
        `,
        footer: `
          <button class="btn btn-secondary" data-modal-close>Close</button>
          <button class="btn btn-primary" id="locateOffGo">${O.icon('mapPin', 14)} View on Map</button>
        `,
        onMount: (body, footer) => {
          footer.querySelector('#locateOffGo').onclick = () => { O.closeModal(); O.navigate('office-finder'); };
        }
      });
    }

    function openAddOffice() {
      O.openModal({
        title: 'Register New Government Office',
        subtitle: 'Add an office branch to the master directory and locator map',
        body: `
          <form id="addOffForm" class="form-grid">
            <div class="form-field full"><label>Office Name *</label><input name="name" class="input" required placeholder="e.g., West Taluk e-Sevai Kendra"></div>
            <div class="form-field"><label>Type</label><select name="type" class="select"><option>Taluk Office</option><option>Collectorate</option><option>Municipal</option><option>RTO</option><option>Sub-Registrar</option><option>Civil Supplies</option><option>Treasury</option><option>e-Sevai</option></select></div>
            <div class="form-field"><label>Zone</label><select name="zone" class="select"><option>Central</option><option>North</option><option>South</option><option>East</option><option>West</option></select></div>
            <div class="form-field"><label>Head Officer *</label><input name="head" class="input" required placeholder="Name & Designation"></div>
            <div class="form-field"><label>Pincode</label><input name="pincode" class="input" value="641010"></div>
            <div class="form-field"><label>Phone</label><input name="phone" class="input" placeholder="0422-2400100"></div>
            <div class="form-field"><label>Counters</label><input name="counters" type="number" class="input" value="6" min="1"></div>
            <div class="form-field full"><label>Address *</label><input name="address" class="input" required placeholder="Street, Landmark, Area"></div>
            <div class="form-field full"><label>Services (comma separated)</label><input name="services" class="input" placeholder="Certificates, Tax Payments, Grievance Desk"></div>
          </form>
        `,
        footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveOffBtn">Save Office</button>`,
        onMount: (body, footer) => {
          footer.querySelector('#saveOffBtn').onclick = () => {
            const f = body.querySelector('#addOffForm');
            if (!f.reportValidity()) return;
            const d = Object.fromEntries(new FormData(f).entries());
            s.offices.unshift({
              id: 'OFF-' + Math.floor(110 + Math.random() * 880),
              name: d.name, type: d.type, zone: d.zone, head: d.head,
              pincode: d.pincode || '641001', phone: d.phone || '0422-2300000',
              email: d.type.toLowerCase().replace(/\s+/g, '') + '@officely.gov',
              hours: '10:00 AM - 5:30 PM', openDays: 'Mon - Fri', address: d.address,
              services: (d.services || 'General Citizen Services').split(',').map((x) => x.trim()).filter(Boolean),
              counters: Number(d.counters) || 4,
              x: 15 + Math.floor(Math.random() * 70), y: 18 + Math.floor(Math.random() * 64)
            });
            O.logActivity('Added government office: ' + d.name, 'office-directory');
            O.save(); O.closeModal(); O.toast('Office added to directory.', 'success'); draw();
          };
        }
      });
    }

    draw();
  };

  /* #02 — Online Government Service Information Portal */
  O.views['service-portal'] = function (main) {
    const s = O.state;
    let q = '', dept = 'All';

    function draw() {
      const depts = ['All', ...new Set(s.services.map((x) => x.dept))];
      const list = s.services.filter((sv) => {
        const mQ = !q || (sv.name + ' ' + sv.eligibility + ' ' + sv.docs.join(' ')).toLowerCase().includes(q.toLowerCase());
        const mD = dept === 'All' || sv.dept === dept;
        return mQ && mD;
      });
      main.innerHTML = `
        ${O.moduleHeader('service-portal', `<button class="btn btn-primary" onclick="Officely.navigate('appointment-booking')">${O.icon('calendar', 15)} Book Counter Slot</button>`)}
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="srvQ" value="${O.esc(q)}" placeholder="Search citizen service, document, eligibility..."></div>
          <select class="select" id="srvDept">${depts.map((d) => `<option ${d === dept ? 'selected' : ''}>${O.esc(d)}</option>`).join('')}</select>
        </div>
        <div class="grid-cards">
          ${list.map((sv) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div>
                  <span class="badge badge-info mb-2">${O.esc(sv.dept)}</span>
                  <h3 class="entity-card-title">${O.esc(sv.name)}</h3>
                </div>
                <span class="badge ${sv.fee === 0 ? 'badge-success' : 'badge-neutral'}">${sv.fee === 0 ? 'FREE' : O.currency(sv.fee)}</span>
              </div>
              <p class="text-sm text-muted mb-0">${O.esc(sv.eligibility)}</p>
              <div class="entity-card-meta">
                <span><strong>SLA:</strong> ${sv.slaDays} day(s)</span>
                <span><strong>Mode:</strong> ${O.esc(sv.mode)}</span>
              </div>
              <div>
                <div class="text-xs fw-600 mb-2">Required Documents</div>
                <div class="chip-list">${sv.docs.map((doc) => `<span class="badge badge-neutral">${O.esc(doc)}</span>`).join('')}</div>
              </div>
              <div class="entity-card-foot">
                <span class="mono text-xs text-muted">${O.esc(sv.id)}</span>
                <button class="btn btn-primary btn-xs" data-go-srv="${O.esc(sv.targetRoute)}">Apply Online ${O.icon('arrowRight', 13)}</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      main.querySelector('#srvQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#srvQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelector('#srvDept').onchange = (e) => { dept = e.target.value; draw(); };
      main.querySelectorAll('[data-go-srv]').forEach((b) => b.onclick = () => O.navigate(b.dataset.goSrv));
    }
    draw();
  };

  /* #03 — Public Grievance Registration System */
  O.views['grievance-registration'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';

    function draw() {
      const openCount = s.grievances.filter((g) => g.status !== 'Resolved').length;
      main.innerHTML = `
        ${O.moduleHeader('grievance-registration', `
          <button class="btn btn-secondary" onclick="Officely.navigate('complaint-tracking')">${O.icon('radar', 15)} Track Complaint</button>
          <button class="btn btn-secondary" id="expGrv">${O.icon('download', 15)} Export CSV</button>
        `)}
        <div class="grid-2" style="align-items:start">
          <div class="card mb-0">
            <div class="card-header"><div><h3>Register a Public Grievance</h3><p>Receive an instant ticket ID routed to the responsible department</p></div></div>
            <div class="card-inner">
              <form id="grvForm" class="form-grid">
                <div class="form-field"><label>Citizen Full Name *</label><input name="citizen" class="input" required placeholder="Your full name"></div>
                <div class="form-field"><label>Mobile Number *</label><input name="phone" class="input" required placeholder="10-digit mobile"></div>
                <div class="form-field"><label>Department *</label><select name="dept" class="select"><option>Municipal</option><option>Revenue</option><option>Transport</option><option>Civil Supplies</option><option>Water Board</option><option>Health</option><option>Treasury</option></select></div>
                <div class="form-field"><label>Priority</label><select name="priority" class="select"><option>Medium</option><option>High</option><option>Low</option></select></div>
                <div class="form-field"><label>Category</label><input name="category" class="input" placeholder="e.g., Water Supply, Delay, Ration"></div>
                <div class="form-field"><label>Location / Ward *</label><input name="location" class="input" required placeholder="Ward, Street, Area"></div>
                <div class="form-field full"><label>Grievance Subject *</label><input name="subject" class="input" required placeholder="Short summary of the issue"></div>
                <div class="form-field full"><label>Detailed Description *</label><textarea name="description" class="textarea" required placeholder="Explain when the issue started and who is affected..."></textarea></div>
                <div class="form-field full"><button class="btn btn-primary" type="submit">${O.icon('megaphone', 15)} Submit Grievance & Generate Ticket</button></div>
              </form>
            </div>
          </div>

          <div class="card mb-0">
            <div class="card-header"><div><h3>Recent Grievance Register</h3><p>${openCount} active / ${s.grievances.length} total tickets</p></div></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Ticket</th><th>Issue</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${s.grievances.map((g) => `
                    <tr>
                      <td class="mono fw-600">${O.esc(g.id)}</td>
                      <td><div class="cell-title">${O.esc(g.subject)}</div><div class="cell-sub">${O.esc(g.citizen)} • ${O.esc(g.dept)}</div></td>
                      <td>${O.statusBadge(g.priority)}</td>
                      <td>${O.statusBadge(g.status)}</td>
                      <td>
                        <div class="btn-group">
                          <button class="btn btn-secondary btn-xs" data-track-grv="${O.esc(g.id)}">Track</button>
                          ${isOfficer && g.status !== 'Resolved' ? `<button class="btn btn-success btn-xs" data-resolve-grv="${O.esc(g.id)}">Resolve</button>` : ''}
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      main.querySelector('#expGrv').onclick = () => O.exportCSV('officely-grievances.csv', s.grievances);
      main.querySelector('#grvForm').onsubmit = (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.target).entries());
        const id = 'GRV-2026-' + Math.floor(1050 + Math.random() * 8900);
        s.grievances.unshift({
          id, citizen: d.citizen, phone: d.phone, dept: d.dept, category: d.category || 'General',
          priority: d.priority, status: 'Registered', office: 'District Collectorate Complex',
          location: d.location, subject: d.subject, description: d.description,
          date: O.today(), assignedTo: 'Auto-Routed Queue', eta: 'Within 7 working days', rating: null,
          timeline: [{ stage: 'Registered', at: O.today() + ' ' + new Date().toTimeString().slice(0, 5), note: 'Ticket registered via online grievance portal.' }]
        });
        O.logActivity(`New grievance ${id} filed (${d.dept})`, 'complaint-tracking');
        O.save();
        O.toast(`Grievance registered! Ticket ID: ${id}`, 'success');
        draw();
      };
      main.querySelectorAll('[data-track-grv]').forEach((b) => b.onclick = () => {
        O.tempQuery = b.dataset.trackGrv;
        O.navigate('complaint-tracking');
      });
      main.querySelectorAll('[data-resolve-grv]').forEach((b) => b.onclick = () => {
        const g = s.grievances.find((x) => x.id === b.dataset.resolveGrv);
        if (!g) return;
        g.status = 'Resolved';
        g.timeline.push({ stage: 'Resolved', at: O.today() + ' ' + new Date().toTimeString().slice(0, 5), note: 'Marked resolved by Officer.' });
        O.logActivity(`Grievance ${g.id} resolved`, 'complaint-tracking');
        O.save(); O.toast(`${g.id} marked Resolved.`, 'success'); draw();
      });
    }
    draw();
  };

  /* #04 — Digital Certificate Application System */
  O.views['certificate-applications'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';
    let filterStatus = 'All';

    function draw() {
      const list = s.certificates.filter((c) => filterStatus === 'All' || c.status === filterStatus);
      main.innerHTML = `
        ${O.moduleHeader('certificate-applications', `
          <button class="btn btn-secondary" id="expCert">${O.icon('download', 15)} Export CSV</button>
          <button class="btn btn-primary" id="newCertBtn">${O.icon('plus', 15)} Apply for Certificate</button>
        `)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Applications</span><span class="kpi-icon">${O.icon('award', 15)}</span></div><div class="kpi-value">${s.certificates.length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Issued & Signed</span><span class="kpi-icon success">${O.icon('shieldCheck', 15)}</span></div><div class="kpi-value">${s.certificates.filter((c) => c.status === 'Issued').length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Under Review</span><span class="kpi-icon warning">${O.icon('clock', 15)}</span></div><div class="kpi-value">${s.certificates.filter((c) => c.status === 'Under Review' || c.status === 'Submitted').length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Verified Ready</span><span class="kpi-icon purple">${O.icon('check', 15)}</span></div><div class="kpi-value">${s.certificates.filter((c) => c.status === 'Verified').length}</div></div>
        </div>
        <div class="toolbar">
          <div class="btn-group">
            ${['All', 'Submitted', 'Under Review', 'Verified', 'Issued'].map((st) => `<button class="btn btn-sm ${filterStatus === st ? 'btn-primary' : 'btn-secondary'}" data-cfilt="${st}">${st}</button>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Certificate ID</th><th>Type & Applicant</th><th>Office</th><th>Applied</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                ${list.map((c) => `
                  <tr>
                    <td class="mono fw-600">${O.esc(c.id)}</td>
                    <td><div class="cell-title">${O.esc(c.type)}</div><div class="cell-sub">${O.esc(c.applicant)} • ${O.esc(c.purpose)}</div></td>
                    <td>${O.esc(c.office)}</td>
                    <td>${O.esc(c.date)}</td>
                    <td>${O.statusBadge(c.status)}</td>
                    <td>
                      <div class="btn-group">
                        <button class="btn btn-secondary btn-xs" data-print-cert="${O.esc(c.id)}">${O.icon('printer', 13)} Preview</button>
                        ${isOfficer && c.status !== 'Issued' ? `<button class="btn btn-success btn-xs" data-issue-cert="${O.esc(c.id)}">${c.status === 'Verified' ? 'Issue' : 'Advance'}</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      main.querySelector('#expCert').onclick = () => O.exportCSV('officely-certificates.csv', s.certificates);
      main.querySelectorAll('[data-cfilt]').forEach((b) => b.onclick = () => { filterStatus = b.dataset.cfilt; draw(); });
      main.querySelectorAll('[data-print-cert]').forEach((b) => b.onclick = () => {
        const c = s.certificates.find((x) => x.id === b.dataset.printCert);
        O.showOfficialDoc({
          modalTitle: c.type,
          heading: 'OFFICIAL ' + c.type.toUpperCase(),
          subheading: c.office + ' • Revenue & Digital Certification Wing',
          seal: c.status === 'Issued' ? 'DIGITALLY ISSUED' : c.status.toUpperCase(),
          docId: c.id,
          hash: c.hash,
          fields: [
            { label: 'Applicant Name', value: c.applicant },
            { label: 'Parent / Guardian', value: c.parent },
            { label: 'Annual Family Income', value: O.currency(c.income) },
            { label: 'Purpose', value: c.purpose },
            { label: 'Issue Date', value: c.date },
            { label: 'Valid Until', value: c.validUntil },
            { label: 'Issuing Authority', value: c.verifier },
            { label: 'Current Status', value: c.status }
          ],
          note: 'This digitally generated certificate can be independently verified at any time under Module #08 (Digital Document Verification System) using the Certificate ID or SHA-256 hash.'
        });
      });
      main.querySelectorAll('[data-issue-cert]').forEach((b) => b.onclick = () => {
        const c = s.certificates.find((x) => x.id === b.dataset.issueCert);
        const seq = ['Submitted', 'Under Review', 'Verified', 'Issued'];
        const next = seq[Math.min(seq.length - 1, seq.indexOf(c.status) + 1)];
        c.status = next;
        if (next === 'Verified' || next === 'Issued') {
          c.hash = O.genHash('CERT');
          c.verifier = 'S. Karthikeyan, Tahsildar';
        }
        O.logActivity(`Certificate ${c.id} moved to ${next}`, 'certificate-applications');
        O.save(); O.toast(`${c.id} updated to ${next}.`, 'success'); draw();
      });
      main.querySelector('#newCertBtn').onclick = () => {
        O.openModal({
          title: 'Apply for Digital Certificate',
          subtitle: 'Submit online request with automatic verification hash queuing',
          body: `
            <form id="certForm" class="form-grid">
              <div class="form-field full"><label>Certificate Type *</label><select name="type" class="select"><option>Income Certificate</option><option>Community Certificate</option><option>Residence / Domicile Certificate</option><option>Nativity Certificate</option><option>Non-Creamy Layer Certificate</option><option>Senior Citizen Certificate</option></select></div>
              <div class="form-field"><label>Applicant Full Name *</label><input name="applicant" class="input" required></div>
              <div class="form-field"><label>Parent / Guardian Name *</label><input name="parent" class="input" required></div>
              <div class="form-field"><label>Annual Family Income (₹)</label><input name="income" type="number" class="input" value="180000"></div>
              <div class="form-field"><label>Purpose *</label><input name="purpose" class="input" required placeholder="e.g., Higher Studies, Scholarship"></div>
              <div class="form-field full"><label>Issuing Office</label><select name="office" class="select">${s.offices.map((o) => `<option>${O.esc(o.name)}</option>`).join('')}</select></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="submitCertBtn">Submit Application</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#submitCertBtn').onclick = () => {
              const f = body.querySelector('#certForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              const id = 'CERT-2026-' + Math.floor(8820 + Math.random() * 1100);
              s.certificates.unshift({
                id, type: d.type, applicant: d.applicant, parent: d.parent,
                income: Number(d.income) || 0, purpose: d.purpose, office: d.office,
                date: O.today(), validUntil: '2027-12-30', status: 'Submitted',
                hash: 'PENDING-' + id.slice(-4), verifier: 'Pending'
              });
              O.logActivity(`Submitted ${d.type} (${id})`, 'certificate-applications');
              O.save(); O.closeModal(); O.toast(`Certificate application ${id} submitted!`, 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #05 — Government Scheme Information Tracker */
  O.views['scheme-tracker'] = function (main) {
    const s = O.state;
    let level = 'All', showSaved = false, eligibleOnly = null;

    function draw() {
      const list = s.schemes.filter((sc) => {
        if (level !== 'All' && sc.level !== level) return false;
        if (showSaved && !sc.saved) return false;
        if (eligibleOnly) {
          const okIncome = eligibleOnly.income <= sc.maxIncome;
          const okAge = eligibleOnly.age >= sc.minAge && eligibleOnly.age <= sc.maxAge;
          const okOcc = sc.occupation === 'Any' || sc.occupation === eligibleOnly.occ;
          return okIncome && okAge && okOcc;
        }
        return true;
      });
      main.innerHTML = `
        ${O.moduleHeader('scheme-tracker', `
          <button class="btn ${showSaved ? 'btn-primary' : 'btn-secondary'}" id="toggleSaved">${O.icon('star', 15)} Saved (${s.schemes.filter((x) => x.saved).length})</button>
          <button class="btn btn-navy" id="eligCheckBtn">Check My Eligibility</button>
        `)}
        ${eligibleOnly ? `<div class="verify-box valid mb-3 flex-between"><span><strong>Eligibility Filter Active:</strong> Age ${eligibleOnly.age} • Income ${O.currency(eligibleOnly.income)} • ${O.esc(eligibleOnly.occ)} (${list.length} matching schemes)</span><button class="btn btn-secondary btn-xs" id="clearElig">Clear</button></div>` : ''}
        <div class="toolbar">
          <div class="btn-group">
            ${['All', 'Central', 'State'].map((lv) => `<button class="btn btn-sm ${level === lv ? 'btn-primary' : 'btn-secondary'}" data-lv="${lv}">${lv} Schemes</button>`).join('')}
          </div>
        </div>
        <div class="grid-cards">
          ${list.map((sc) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div>
                  <div class="chip-list mb-2">
                    <span class="badge badge-info">${O.esc(sc.level)}</span>
                    <span class="badge badge-neutral">${O.esc(sc.category)}</span>
                    ${O.statusBadge(sc.status)}
                  </div>
                  <h3 class="entity-card-title">${O.esc(sc.name)}</h3>
                </div>
                <button class="btn btn-ghost btn-xs" data-save-sch="${O.esc(sc.id)}" title="Bookmark scheme">${sc.saved ? '★ Saved' : '☆ Save'}</button>
              </div>
              <p class="text-sm text-muted mb-0">${O.esc(sc.summary)}</p>
              <div class="entity-card-meta">
                <span><strong>Benefit:</strong> ${O.esc(sc.benefit)}</span>
                <span><strong>Income Cap:</strong> ${O.currency(sc.maxIncome)}</span>
                <span><strong>Deadline:</strong> ${O.esc(sc.deadline)}</span>
                <span><strong>Applicants:</strong> ${sc.applicants.toLocaleString('en-IN')}</span>
              </div>
              <div class="entity-card-foot">
                <span class="text-xs text-muted">Occupation: ${O.esc(sc.occupation)}</span>
                <button class="btn btn-primary btn-xs" data-apply-sch="${O.esc(sc.id)}">Apply / Track</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      main.querySelector('#toggleSaved').onclick = () => { showSaved = !showSaved; draw(); };
      if (eligibleOnly) main.querySelector('#clearElig').onclick = () => { eligibleOnly = null; draw(); };
      main.querySelectorAll('[data-lv]').forEach((b) => b.onclick = () => { level = b.dataset.lv; draw(); });
      main.querySelectorAll('[data-save-sch]').forEach((b) => b.onclick = () => {
        const sc = s.schemes.find((x) => x.id === b.dataset.saveSch);
        sc.saved = !sc.saved; O.save(); draw();
      });
      main.querySelectorAll('[data-apply-sch]').forEach((b) => b.onclick = () => {
        const sc = s.schemes.find((x) => x.id === b.dataset.applySch);
        sc.applicants += 1; O.save();
        O.logActivity(`Registered interest in ${sc.name}`, 'scheme-tracker');
        O.toast(`Tracked & registered interest in ${sc.name}.`, 'success'); draw();
      });
      main.querySelector('#eligCheckBtn').onclick = () => {
        O.openModal({
          title: 'Scheme Eligibility Checker',
          subtitle: 'Filter central & state schemes matching your profile',
          body: `
            <form id="eligForm" class="form-grid">
              <div class="form-field"><label>Your Age</label><input name="age" type="number" class="input" value="22" min="0" max="110"></div>
              <div class="form-field"><label>Annual Family Income (₹)</label><input name="income" type="number" class="input" value="200000"></div>
              <div class="form-field full"><label>Primary Occupation / Group</label><select name="occ" class="select"><option>Student</option><option>Farmer</option><option>Self-Employed</option><option>Senior</option><option>Salaried</option></select></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="runElig">Find Eligible Schemes</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#runElig').onclick = () => {
              const d = Object.fromEntries(new FormData(body.querySelector('#eligForm')).entries());
              eligibleOnly = { age: Number(d.age), income: Number(d.income), occ: d.occ };
              O.closeModal(); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #06 — Online Appointment Booking for Government Offices */
  O.views['appointment-booking'] = function (main) {
    const s = O.state;
    const slots = ['09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM'];
    let pickedSlot = '11:30 AM';

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('appointment-booking', '')}
        <div class="grid-2" style="align-items:start">
          <div class="card mb-0">
            <div class="card-header"><div><h3>Book an Office Counter Slot</h3><p>Instant token generation with digital pass preview</p></div></div>
            <div class="card-inner">
              <form id="aptForm" class="form-grid">
                <div class="form-field full"><label>Select Government Office *</label><select name="office" class="select">${s.offices.map((o) => `<option>${O.esc(o.name)}</option>`).join('')}</select></div>
                <div class="form-field"><label>Citizen Name *</label><input name="citizen" class="input" required placeholder="Full name"></div>
                <div class="form-field"><label>Mobile Number *</label><input name="phone" class="input" required placeholder="10-digit mobile"></div>
                <div class="form-field"><label>Service Purpose *</label><input name="service" class="input" required placeholder="e.g., Land Patta, DL Test"></div>
                <div class="form-field"><label>Appointment Date *</label><input name="date" type="date" class="input" value="${O.today()}" required></div>
                <div class="form-field full">
                  <label>Select Available Time Slot</label>
                  <div class="slot-grid">
                    ${slots.map((sl) => {
                      const booked = s.appointments.filter((a) => a.slot === sl && a.status !== 'Cancelled').length;
                      const full = booked >= 3;
                      return `<button type="button" class="slot-btn ${pickedSlot === sl ? 'selected' : ''}" data-slot="${sl}" ${full ? 'disabled' : ''}>${sl}<small>${full ? 'Full' : (3 - booked) + ' left'}</small></button>`;
                    }).join('')}
                  </div>
                </div>
                <div class="form-field full"><button class="btn btn-primary" type="submit">${O.icon('calendar', 15)} Confirm Slot & Generate Token</button></div>
              </form>
            </div>
          </div>

          <div class="card mb-0">
            <div class="card-header"><div><h3>Booked Appointments & Queue Tokens</h3><p>${s.appointments.length} total bookings</p></div></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Token</th><th>Citizen & Office</th><th>Slot</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${s.appointments.map((a) => `
                    <tr>
                      <td class="mono fw-700">${O.esc(a.token)}</td>
                      <td><div class="cell-title">${O.esc(a.citizen)}</div><div class="cell-sub">${O.esc(a.service)} • ${O.esc(a.office)}</div></td>
                      <td><div>${O.esc(a.date)}</div><div class="cell-sub">${O.esc(a.slot)}</div></td>
                      <td>${O.statusBadge(a.status)}</td>
                      <td>
                        <div class="btn-group">
                          <button class="btn btn-secondary btn-xs" data-pass-apt="${O.esc(a.id)}">Pass</button>
                          ${a.status === 'Confirmed' ? `<button class="btn btn-success btn-xs" data-checkin-apt="${O.esc(a.id)}">Check In</button>` : ''}
                          ${a.status !== 'Cancelled' && a.status !== 'Completed' ? `<button class="btn btn-ghost btn-xs danger-text" data-cancel-apt="${O.esc(a.id)}">Cancel</button>` : ''}
                        </div>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      main.querySelectorAll('[data-slot]').forEach((b) => b.onclick = () => {
        pickedSlot = b.dataset.slot;
        main.querySelectorAll('[data-slot]').forEach((x) => x.classList.toggle('selected', x.dataset.slot === pickedSlot));
      });
      main.querySelector('#aptForm').onsubmit = (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.target).entries());
        const id = 'APT-2026-' + Math.floor(310 + Math.random() * 680);
        const token = d.office.slice(0, 1).toUpperCase() + '-' + Math.floor(105 + Math.random() * 880);
        s.appointments.unshift({ id, token, citizen: d.citizen, phone: d.phone, office: d.office, service: d.service, date: d.date, slot: pickedSlot, status: 'Confirmed' });
        O.logActivity(`Appointment ${token} booked at ${d.office}`, 'appointment-booking');
        O.save(); O.toast(`Appointment confirmed! Token ${token}`, 'success'); draw();
      };
      main.querySelectorAll('[data-checkin-apt]').forEach((b) => b.onclick = () => {
        const a = s.appointments.find((x) => x.id === b.dataset.checkinApt);
        a.status = 'Checked In'; O.save(); O.toast(`Token ${a.token} checked in.`, 'success'); draw();
      });
      main.querySelectorAll('[data-cancel-apt]').forEach((b) => b.onclick = () => {
        const a = s.appointments.find((x) => x.id === b.dataset.cancelApt);
        a.status = 'Cancelled'; O.save(); O.toast(`Appointment ${a.id} cancelled.`, 'warning'); draw();
      });
      main.querySelectorAll('[data-pass-apt]').forEach((b) => b.onclick = () => {
        const a = s.appointments.find((x) => x.id === b.dataset.passApt);
        O.showOfficialDoc({
          modalTitle: 'Appointment Entry Pass',
          heading: 'GOVERNMENT OFFICE APPOINTMENT PASS',
          subheading: a.office,
          seal: 'TOKEN ' + a.token,
          docId: a.id,
          hash: 'SLOT-' + a.token + '-' + a.date,
          fields: [
            { label: 'Queue Token', value: a.token },
            { label: 'Visitor Name', value: a.citizen },
            { label: 'Service Requested', value: a.service },
            { label: 'Date & Time Slot', value: a.date + ' at ' + a.slot },
            { label: 'Contact', value: a.phone },
            { label: 'Status', value: a.status }
          ],
          note: 'Please arrive 10 minutes before your scheduled slot and carry original identity proof.'
        });
      });
    }
    draw();
  };

  /* #07 — Public Complaint Tracking Application */
  O.views['complaint-tracking'] = function (main) {
    const s = O.state;
    let selectedId = O.tempQuery || (s.grievances[0] && s.grievances[0].id) || '';
    O.tempQuery = null;

    function draw() {
      const g = s.grievances.find((x) => x.id.toUpperCase() === selectedId.trim().toUpperCase());
      const stages = ['Registered', 'Assigned', 'Field Inspection', 'Action Taken', 'Resolved'];
      const doneStages = g ? g.timeline.map((t) => t.stage) : [];

      main.innerHTML = `
        ${O.moduleHeader('complaint-tracking', `<button class="btn btn-primary" onclick="Officely.navigate('grievance-registration')">${O.icon('plus', 15)} File New Grievance</button>`)}
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input mono" id="trackInput" value="${O.esc(selectedId)}" placeholder="Enter Ticket ID (e.g., GRV-2026-1041)"></div>
          <button class="btn btn-primary" id="trackBtn">Track Status</button>
          <div class="btn-group">
            ${s.grievances.slice(0, 4).map((x) => `<button class="btn btn-xs ${g && g.id === x.id ? 'btn-navy' : 'btn-secondary'}" data-pick-g="${O.esc(x.id)}">${O.esc(x.id)}</button>`).join('')}
          </div>
        </div>
        ${g ? `
          <div class="grid-2" style="align-items:start">
            <div class="card mb-0">
              <div class="card-header">
                <div><h3>${O.esc(g.id)} — ${O.esc(g.subject)}</h3><p>Filed by ${O.esc(g.citizen)} on ${O.esc(g.date)}</p></div>
                ${O.statusBadge(g.status)}
              </div>
              <div class="card-inner">
                <p class="text-sm">${O.esc(g.description)}</p>
                <div class="doc-grid">
                  <div class="doc-row"><span>Department</span><strong>${O.esc(g.dept)}</strong></div>
                  <div class="doc-row"><span>Assigned Officer</span><strong>${O.esc(g.assignedTo)}</strong></div>
                  <div class="doc-row"><span>Location</span><strong>${O.esc(g.location)}</strong></div>
                  <div class="doc-row"><span>Expected Resolution</span><strong>${O.esc(g.eta)}</strong></div>
                </div>
                <div class="btn-group mt-2">
                  ${g.status !== 'Resolved' ? `<button class="btn btn-danger btn-sm" id="escalateBtn">Escalate Complaint</button>` : ''}
                  ${g.status !== 'Resolved' ? `<button class="btn btn-success btn-sm" id="markDoneBtn">Mark Resolved</button>` : ''}
                  <button class="btn btn-secondary btn-sm" id="addNoteBtn">Add Follow-up Remark</button>
                </div>
              </div>
            </div>

            <div class="card mb-0">
              <div class="card-header"><div><h3>Live Resolution Timeline</h3><p>Step-by-step audit trail</p></div></div>
              <div class="card-inner">
                <div class="timeline">
                  ${stages.map((st, idx) => {
                    const entry = g.timeline.find((t) => t.stage === st);
                    const isDone = Boolean(entry);
                    const isCur = !isDone && idx === doneStages.length;
                    return `
                      <div class="timeline-item ${isDone ? 'done' : isCur ? 'current' : ''}">
                        <span class="timeline-dot"></span>
                        <div class="timeline-title">${O.esc(st)}</div>
                        <div class="timeline-meta">${entry ? O.esc(entry.at + ' — ' + entry.note) : (isCur ? 'Currently in queue' : 'Pending previous stage')}</div>
                      </div>
                    `;
                  }).join('')}
                </div>
                ${g.timeline.filter((t) => !stages.includes(t.stage)).length ? `
                  <div class="divider"></div>
                  <div class="text-xs fw-700 mb-2">FOLLOW-UP REMARKS</div>
                  ${g.timeline.filter((t) => !stages.includes(t.stage)).map((t) => `<div class="text-sm mb-2"><strong>${O.esc(t.at)}:</strong> ${O.esc(t.note)}</div>`).join('')}
                ` : ''}
              </div>
            </div>
          </div>
        ` : `<div class="card"><div class="empty-state"><strong>Ticket not found</strong>Enter a valid ticket ID such as <code>GRV-2026-1041</code>.</div></div>`}
      `;

      main.querySelector('#trackBtn').onclick = () => { selectedId = main.querySelector('#trackInput').value; draw(); };
      main.querySelectorAll('[data-pick-g]').forEach((b) => b.onclick = () => { selectedId = b.dataset.pickG; draw(); });
      if (g) {
        const escBtn = main.querySelector('#escalateBtn');
        if (escBtn) escBtn.onclick = () => {
          g.status = 'Escalated';
          g.timeline.push({ stage: 'Escalation', at: O.today(), note: 'Escalated to Department Head / District Collector.' });
          O.save(); O.toast(`${g.id} escalated for priority action.`, 'warning'); draw();
        };
        const doneBtn = main.querySelector('#markDoneBtn');
        if (doneBtn) doneBtn.onclick = () => {
          g.status = 'Resolved';
          if (!g.timeline.some((t) => t.stage === 'Resolved')) g.timeline.push({ stage: 'Resolved', at: O.today(), note: 'Closed upon resolution.' });
          O.save(); O.toast(`${g.id} marked Resolved.`, 'success'); draw();
        };
        main.querySelector('#addNoteBtn').onclick = () => {
          O.openModal({
            title: 'Add Follow-up Remark',
            subtitle: g.id,
            body: `<textarea id="remTxt" class="textarea" placeholder="Write a follow-up update or citizen remark..."></textarea>`,
            footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveRem">Add Remark</button>`,
            onMount: (body, footer) => {
              footer.querySelector('#saveRem').onclick = () => {
                const txt = body.querySelector('#remTxt').value.trim();
                if (!txt) return;
                g.timeline.push({ stage: 'Remark', at: O.today() + ' ' + new Date().toTimeString().slice(0, 5), note: txt });
                O.save(); O.closeModal(); O.toast('Remark appended to timeline.', 'success'); draw();
              };
            }
          });
        };
      }
    }
    draw();
  };

  /* #08 — Digital Document Verification System */
  O.views['document-verification'] = function (main) {
    const s = O.state;
    let query = 'CERT-2026-8801';
    let lastChecked = O.verifyLookup(query);

    const samples = ['CERT-2026-8801', 'BC-2026-00412', 'PAT-8812', 'DL-TN37-20260012', 'RC-TN-440192', 'PPO-2026-9012', 'HLD-14-0892'];

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('document-verification', '')}
        <div class="card">
          <div class="card-header"><div><h3>Instant Cross-Module Authenticity Check</h3><p>Verifies live records across Certificates, Birth Registry, Land Patta, Property, Driving Licences, Ration Cards, and Pensions</p></div></div>
          <div class="card-inner">
            <div class="flex gap-2 flex-wrap mb-3">
              <input id="verInput" class="input mono" style="flex:1;min-width:240px" value="${O.esc(query)}" placeholder="Enter Document ID, Patta No., Holding No., or SHA-256 Hash...">
              <button class="btn btn-primary" id="verBtn">${O.icon('shieldCheck', 15)} Verify Authenticity</button>
            </div>
            <div class="chip-list mb-4">
              <span class="text-xs text-muted" style="align-self:center">Try sample IDs:</span>
              ${samples.map((sp) => `<button type="button" class="btn btn-secondary btn-xs mono" data-sp="${sp}">${sp}</button>`).join('')}
            </div>

            ${lastChecked ? `
              <div class="verify-box valid">
                <div class="flex-between flex-wrap gap-2 mb-3">
                  <div>
                    <span class="badge badge-success mb-2">AUTHENTIC RECORD FOUND</span>
                    <h3 style="margin:0;font-size:17px">${O.esc(lastChecked.title)}</h3>
                    <div class="text-sm text-muted">${O.esc(lastChecked.kind)} • Issued by ${O.esc(lastChecked.issuer)}</div>
                  </div>
                  ${O.qrSvg(lastChecked.id + '|' + lastChecked.hash, 66)}
                </div>
                <div class="doc-grid mb-0">
                  <div class="doc-row"><span>Document ID</span><strong class="mono">${O.esc(lastChecked.id)}</strong></div>
                  <div class="doc-row"><span>Holder / Owner</span><strong>${O.esc(lastChecked.owner)}</strong></div>
                  <div class="doc-row"><span>Status</span><strong>${O.esc(lastChecked.status)}</strong></div>
                  <div class="doc-row"><span>Digital Hash / Token</span><strong class="mono">${O.esc(lastChecked.hash)}</strong></div>
                </div>
              </div>
            ` : `
              <div class="verify-box invalid">
                <span class="badge badge-danger mb-2">NO MATCHING RECORD</span>
                <div class="fw-600">No official record matched "${O.esc(query)}".</div>
                <div class="text-sm text-muted">Double-check the ID or verify that the document has been issued in the corresponding module.</div>
              </div>
            `}
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div><h3>Recent Verified Registry Ledger</h3><p>Live count of verifiable credentials across modules</p></div></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Registry Source</th><th>Total Records</th><th>Verified / Issued</th><th>Pending</th></tr></thead>
              <tbody>
                <tr><td class="fw-600">Digital Certificates (#04)</td><td>${s.certificates.length}</td><td>${s.certificates.filter((x) => x.status === 'Issued' || x.status === 'Verified').length}</td><td>${s.certificates.filter((x) => x.status !== 'Issued' && x.status !== 'Verified').length}</td></tr>
                <tr><td class="fw-600">Birth Certificates (#13)</td><td>${s.birthCerts.length}</td><td>${s.birthCerts.filter((x) => x.status === 'Issued').length}</td><td>${s.birthCerts.filter((x) => x.status !== 'Issued').length}</td></tr>
                <tr><td class="fw-600">Land Records (#17)</td><td>${s.landRecords.length}</td><td>${s.landRecords.filter((x) => x.mutationStatus === 'Verified').length}</td><td>${s.landRecords.filter((x) => x.mutationStatus !== 'Verified').length}</td></tr>
                <tr><td class="fw-600">Driving Licences (#18)</td><td>${s.drivingLicences.length}</td><td>${s.drivingLicences.filter((x) => x.status === 'Issued').length}</td><td>${s.drivingLicences.filter((x) => x.status !== 'Issued').length}</td></tr>
                <tr><td class="fw-600">Property Records (#22)</td><td>${s.properties.length}</td><td>${s.properties.length}</td><td>0</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;

      main.querySelector('#verBtn').onclick = () => {
        query = main.querySelector('#verInput').value;
        lastChecked = O.verifyLookup(query);
        draw();
      };
      main.querySelectorAll('[data-sp]').forEach((b) => b.onclick = () => {
        query = b.dataset.sp;
        lastChecked = O.verifyLookup(query);
        draw();
      });
    }
    draw();
  };

  /* #09 — Government Employee Directory */
  O.views['employee-directory'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';
    let q = '', dept = 'All';

    function draw() {
      const depts = ['All', ...new Set(s.employees.map((e) => e.dept))];
      const list = s.employees.filter((e) => {
        const mQ = !q || (e.name + ' ' + e.designation + ' ' + e.office + ' ' + e.id).toLowerCase().includes(q.toLowerCase());
        const mD = dept === 'All' || e.dept === dept;
        return mQ && mD;
      });
      main.innerHTML = `
        ${O.moduleHeader('employee-directory', `
          <button class="btn btn-secondary" id="expEmp">${O.icon('download', 15)} Export CSV</button>
          <button class="btn btn-primary" id="addEmpBtn">${O.icon('plus', 15)} Add Employee</button>
        `)}
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="empQ" value="${O.esc(q)}" placeholder="Search official name, ID, designation, office..."></div>
          <select class="select" id="empDept">${depts.map((d) => `<option ${d === dept ? 'selected' : ''}>${O.esc(d)}</option>`).join('')}</select>
        </div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Emp ID</th><th>Official & Designation</th><th>Department / Office</th><th>Contact & Ext.</th><th>Duty Status</th>${isOfficer ? '<th>Update</th>' : ''}</tr></thead>
              <tbody>
                ${list.map((e) => `
                  <tr>
                    <td class="mono fw-600">${O.esc(e.id)}</td>
                    <td><div class="cell-title">${O.esc(e.name)}</div><div class="cell-sub">${O.esc(e.designation)}</div></td>
                    <td><div class="cell-title">${O.esc(e.dept)}</div><div class="cell-sub">${O.esc(e.office)}</div></td>
                    <td><div>${O.esc(e.phone)} <span class="mono text-muted">ext ${O.esc(e.ext)}</span></div><div class="cell-sub">${O.esc(e.email)}</div></td>
                    <td>${O.statusBadge(e.status)}</td>
                    ${isOfficer ? `<td><select class="select" style="height:28px;font-size:12px" data-emp-st="${O.esc(e.id)}"><option ${e.status === 'On Duty' ? 'selected' : ''}>On Duty</option><option ${e.status === 'In Meeting' ? 'selected' : ''}>In Meeting</option><option ${e.status === 'On Field' ? 'selected' : ''}>On Field</option><option ${e.status === 'On Leave' ? 'selected' : ''}>On Leave</option></select></td>` : ''}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      main.querySelector('#empQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#empQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelector('#empDept').onchange = (e) => { dept = e.target.value; draw(); };
      main.querySelector('#expEmp').onclick = () => O.exportCSV('officely-employees.csv', s.employees);
      main.querySelectorAll('[data-emp-st]').forEach((sel) => sel.onchange = () => {
        const emp = s.employees.find((x) => x.id === sel.dataset.empSt);
        emp.status = sel.value; O.save(); O.toast(`${emp.name} status set to ${emp.status}.`, 'info'); draw();
      });
      main.querySelector('#addEmpBtn').onclick = () => {
        O.openModal({
          title: 'Add Government Employee',
          body: `
            <form id="empForm" class="form-grid">
              <div class="form-field"><label>Full Name *</label><input name="name" class="input" required></div>
              <div class="form-field"><label>Designation *</label><input name="designation" class="input" required></div>
              <div class="form-field"><label>Department</label><input name="dept" class="input" value="Revenue"></div>
              <div class="form-field"><label>Office</label><select name="office" class="select">${s.offices.map((o) => `<option>${O.esc(o.name)}</option>`).join('')}</select></div>
              <div class="form-field"><label>Phone</label><input name="phone" class="input" value="0422-2301200"></div>
              <div class="form-field"><label>Email</label><input name="email" type="email" class="input" placeholder="name@officely.gov"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveEmp">Save Employee</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveEmp').onclick = () => {
              const f = body.querySelector('#empForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.employees.unshift({ id: 'EMP-' + Math.floor(100 + Math.random() * 899), name: d.name, designation: d.designation, dept: d.dept, office: d.office, phone: d.phone, ext: String(Math.floor(100 + Math.random() * 800)), email: d.email || 'staff@officely.gov', status: 'On Duty' });
              O.save(); O.closeModal(); O.toast('Employee added to directory.', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };
})(window.Officely = window.Officely || {});
