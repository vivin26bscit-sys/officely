/* Officely — Services, Taxes, Locator & Records Modules (#10 to #17) */
(function (O) {
  O.views = O.views || {};

  /* #10 — Online Tax Payment Management System */
  O.views['tax-payment'] = function (main) {
    const s = O.state;
    let q = '', statusFilt = 'All';

    function draw() {
      const paidTotal = s.taxes.filter((t) => t.status === 'Paid').reduce((a, b) => a + b.amount + b.penalty, 0);
      const dueTotal = s.taxes.filter((t) => t.status !== 'Paid').reduce((a, b) => a + b.amount + b.penalty, 0);
      const list = s.taxes.filter((t) => {
        const mQ = !q || (t.id + ' ' + t.assessmentId + ' ' + t.taxpayer + ' ' + t.type).toLowerCase().includes(q.toLowerCase());
        const mS = statusFilt === 'All' || t.status === statusFilt;
        return mQ && mS;
      });

      main.innerHTML = `
        ${O.moduleHeader('tax-payment', `
          <button class="btn btn-secondary" id="expTax">${O.icon('download', 15)} Export CSV</button>
          <button class="btn btn-primary" id="newTaxBtn">${O.icon('plus', 15)} Add Tax Assessment</button>
        `)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Collected Revenue</span><span class="kpi-icon success">${O.icon('wallet', 15)}</span></div><div class="kpi-value">${O.currency(paidTotal)}</div><div class="kpi-sub">${s.taxes.filter((t) => t.status === 'Paid').length} receipts issued</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Pending / Overdue Dues</span><span class="kpi-icon danger">${O.icon('clock', 15)}</span></div><div class="kpi-value">${O.currency(dueTotal)}</div><div class="kpi-sub">${s.taxes.filter((t) => t.status !== 'Paid').length} unpaid assessments</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Overdue Accounts</span><span class="kpi-icon warning">${O.icon('megaphone', 15)}</span></div><div class="kpi-value">${s.taxes.filter((t) => t.status === 'Overdue').length}</div><div class="kpi-sub">Late fee applicable</div></div>
        </div>
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="taxQ" value="${O.esc(q)}" placeholder="Search Assessment ID, taxpayer, tax category..."></div>
          <select class="select" id="taxSt">${['All', 'Pending', 'Overdue', 'Paid'].map((x) => `<option ${x === statusFilt ? 'selected' : ''}>${x}</option>`).join('')}</select>
        </div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bill / Assessment</th><th>Taxpayer & Category</th><th>Period / Due</th><th>Payable</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${list.map((t) => `
                  <tr>
                    <td><div class="mono fw-600">${O.esc(t.id)}</div><div class="cell-sub mono">${O.esc(t.assessmentId)}</div></td>
                    <td><div class="cell-title">${O.esc(t.taxpayer)}</div><div class="cell-sub">${O.esc(t.type)}</div></td>
                    <td><div>${O.esc(t.period)}</div><div class="cell-sub">Due: ${O.esc(t.dueDate)}</div></td>
                    <td><div class="fw-700">${O.currency(t.amount + t.penalty)}</div>${t.penalty ? `<div class="cell-sub danger-text">incl. ${O.currency(t.penalty)} penalty</div>` : ''}</td>
                    <td>${O.statusBadge(t.status)}</td>
                    <td>
                      <div class="btn-group">
                        ${t.status !== 'Paid' ? `<button class="btn btn-primary btn-xs" data-pay-tax="${O.esc(t.id)}">Pay Now</button>` : ''}
                        <button class="btn btn-secondary btn-xs" data-rcp-tax="${O.esc(t.id)}">${O.icon('printer', 13)} Receipt</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      main.querySelector('#taxQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#taxQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelector('#taxSt').onchange = (e) => { statusFilt = e.target.value; draw(); };
      main.querySelector('#expTax').onclick = () => O.exportCSV('officely-taxes.csv', s.taxes);
      main.querySelectorAll('[data-pay-tax]').forEach((b) => b.onclick = () => {
        const t = s.taxes.find((x) => x.id === b.dataset.payTax);
        O.openModal({
          title: 'Online Tax Checkout (Simulated)',
          subtitle: `${t.type} • ${t.assessmentId}`,
          body: `
            <div class="verify-box mb-3 flex-between">
              <div><div class="text-xs text-muted">TOTAL PAYABLE</div><div style="font-size:22px;font-weight:800">${O.currency(t.amount + t.penalty)}</div></div>
              <span class="badge badge-info">${O.esc(t.period)}</span>
            </div>
            <div class="form-field"><label>Select Payment Method</label>
              <select id="payMode" class="select"><option>UPI (BHIM / GPay / PhonePe)</option><option>NetBanking</option><option>Debit / Credit Card</option><option>NEFT / RTGS Challan</option></select>
            </div>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-success" id="confirmPay">Complete Payment</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#confirmPay').onclick = () => {
              const mode = body.querySelector('#payMode').value.split(' ')[0];
              t.status = 'Paid'; t.paidOn = O.today(); t.mode = mode;
              O.logActivity(`Tax ${t.id} paid (${O.currency(t.amount + t.penalty)}) via ${mode}`, 'tax-payment');
              O.save(); O.closeModal(); O.toast(`Payment successful! Receipt ready for ${t.id}.`, 'success'); draw();
            };
          }
        });
      });
      main.querySelectorAll('[data-rcp-tax]').forEach((b) => b.onclick = () => {
        const t = s.taxes.find((x) => x.id === b.dataset.rcpTax);
        O.showOfficialDoc({
          modalTitle: 'Tax Demand / Payment Receipt',
          heading: 'MUNICIPAL & REVENUE TAX ' + (t.status === 'Paid' ? 'RECEIPT' : 'DEMAND NOTICE'),
          subheading: 'Online Tax Payment Management System',
          seal: t.status === 'Paid' ? 'PAID IN FULL' : 'PAYMENT DUE',
          docId: t.id,
          hash: t.status === 'Paid' ? O.genHash('TAX') : 'DUE-' + t.assessmentId,
          fields: [
            { label: 'Assessment ID', value: t.assessmentId },
            { label: 'Taxpayer Name', value: t.taxpayer },
            { label: 'Tax Category', value: t.type },
            { label: 'Billing Period', value: t.period },
            { label: 'Base Tax Amount', value: O.currency(t.amount) },
            { label: 'Late Penalty', value: O.currency(t.penalty) },
            { label: 'Total Amount', value: O.currency(t.amount + t.penalty) },
            { label: 'Payment Status', value: t.status === 'Paid' ? `Paid on ${t.paidOn} (${t.mode})` : t.status }
          ]
        });
      });
      main.querySelector('#newTaxBtn').onclick = () => {
        O.openModal({
          title: 'Create Tax Assessment Entry',
          body: `
            <form id="taxForm" class="form-grid">
              <div class="form-field"><label>Assessment ID *</label><input name="assessmentId" class="input" required placeholder="ASM-XXXXX"></div>
              <div class="form-field"><label>Taxpayer Name *</label><input name="taxpayer" class="input" required></div>
              <div class="form-field"><label>Tax Type</label><select name="type" class="select"><option>Property Tax</option><option>Professional Tax</option><option>Trade Licence Fee</option><option>Road Tax</option><option>Municipal Cess</option></select></div>
              <div class="form-field"><label>Amount (₹) *</label><input name="amount" type="number" class="input" required value="3200"></div>
              <div class="form-field"><label>Period</label><input name="period" class="input" value="FY 2026-27 (H2)"></div>
              <div class="form-field"><label>Due Date</label><input name="dueDate" type="date" class="input" value="2027-02-28"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveTax">Create Bill</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveTax').onclick = () => {
              const f = body.querySelector('#taxForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.taxes.unshift({ id: 'TAX-2026-' + Math.floor(510 + Math.random() * 480), assessmentId: d.assessmentId, taxpayer: d.taxpayer, type: d.type, period: d.period, amount: Number(d.amount) || 0, penalty: 0, dueDate: d.dueDate, status: 'Pending', paidOn: null, mode: null });
              O.save(); O.closeModal(); O.toast('Tax assessment created.', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #11 — Public Service Request Management */
  O.views['service-requests'] = function (main) {
    const s = O.state;

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('service-requests', `<button class="btn btn-primary" id="newPsrBtn">${O.icon('plus', 15)} New Civic Request</button>`)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Requests</span><span class="kpi-icon">${O.icon('wrench', 15)}</span></div><div class="kpi-value">${s.serviceRequests.length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Active / Assigned</span><span class="kpi-icon warning">${O.icon('clock', 15)}</span></div><div class="kpi-value">${s.serviceRequests.filter((r) => r.status !== 'Completed').length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Completed</span><span class="kpi-icon success">${O.icon('check', 15)}</span></div><div class="kpi-value">${s.serviceRequests.filter((r) => r.status === 'Completed').length}</div></div>
        </div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Request ID</th><th>Service Type & Location</th><th>Assigned Team</th><th>Priority / SLA</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${s.serviceRequests.map((r) => `
                  <tr>
                    <td class="mono fw-600">${O.esc(r.id)}</td>
                    <td><div class="cell-title">${O.esc(r.type)}</div><div class="cell-sub">${O.esc(r.ward)} • ${O.esc(r.location)}</div></td>
                    <td><div>${O.esc(r.team)}</div><div class="cell-sub">By ${O.esc(r.requester)}</div></td>
                    <td>${O.statusBadge(r.priority)} <span class="text-xs text-muted">${r.slaHours}h SLA</span></td>
                    <td>${O.statusBadge(r.status)}</td>
                    <td>${r.status !== 'Completed' ? `<button class="btn btn-success btn-xs" data-adv-psr="${O.esc(r.id)}">${r.status === 'Open' ? 'Assign' : r.status === 'Assigned' ? 'Start' : 'Complete'}</button>` : '<span class="text-xs text-muted">Closed</span>'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      main.querySelectorAll('[data-adv-psr]').forEach((b) => b.onclick = () => {
        const r = s.serviceRequests.find((x) => x.id === b.dataset.advPsr);
        if (r.status === 'Open') { r.status = 'Assigned'; r.team = 'Field Squad C'; }
        else if (r.status === 'Assigned') r.status = 'In Progress';
        else r.status = 'Completed';
        O.save(); O.toast(`${r.id} updated to ${r.status}.`, 'success'); draw();
      });
      main.querySelector('#newPsrBtn').onclick = () => {
        O.openModal({
          title: 'Submit Public Service Request',
          body: `
            <form id="psrForm" class="form-grid">
              <div class="form-field"><label>Request Type</label><select name="type" class="select"><option>Streetlight Repair</option><option>Road Pothole Patch</option><option>Garbage Pickup Miss</option><option>Storm Drain Desilting</option><option>Tree Branch Trimming</option><option>Public Toilet Sanitation</option></select></div>
              <div class="form-field"><label>Priority</label><select name="priority" class="select"><option>Medium</option><option>High</option><option>Low</option></select></div>
              <div class="form-field"><label>Requester Name *</label><input name="requester" class="input" required></div>
              <div class="form-field"><label>Ward *</label><input name="ward" class="input" required placeholder="e.g., Ward 14 - Town Hall"></div>
              <div class="form-field full"><label>Exact Location *</label><input name="location" class="input" required placeholder="Landmark, cross street, pole number"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="savePsr">Submit Request</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#savePsr').onclick = () => {
              const f = body.querySelector('#psrForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.serviceRequests.unshift({ id: 'PSR-2026-' + Math.floor(710 + Math.random() * 280), type: d.type, requester: d.requester, ward: d.ward, location: d.location, priority: d.priority, status: 'Open', team: 'Unassigned', date: O.today(), slaHours: d.priority === 'High' ? 24 : 48 });
              O.save(); O.closeModal(); O.toast('Civic service request logged!', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #12 — Government Office Location Finder */
  O.views['office-finder'] = function (main) {
    const s = O.state;
    let zone = 'All', selectedId = (s.offices[0] && s.offices[0].id) || '';

    function draw() {
      const list = s.offices.filter((o) => zone === 'All' || o.zone === zone);
      if (!list.some((o) => o.id === selectedId) && list[0]) selectedId = list[0].id;
      const sel = list.find((o) => o.id === selectedId) || list[0];

      main.innerHTML = `
        ${O.moduleHeader('office-finder', `<button class="btn btn-primary" onclick="Officely.navigate('appointment-booking')">${O.icon('calendar', 15)} Book Visit</button>`)}
        <div class="toolbar">
          <div class="btn-group">
            ${['All', 'Central', 'North', 'South', 'East', 'West'].map((z) => `<button class="btn btn-sm ${zone === z ? 'btn-primary' : 'btn-secondary'}" data-mapz="${z}">${z} Zone</button>`).join('')}
          </div>
          <span class="text-xs text-muted" style="margin-left:auto">Click any map pin to inspect office details & distance</span>
        </div>
        <div class="grid-map">
          <div class="card mb-0">
            <div class="card-header"><div><h3>Interactive District Civic Map</h3><p>Showing ${list.length} government offices</p></div><span class="badge badge-success">Live Layer</span></div>
            <div class="card-inner">
              <div class="map-canvas">${O.officeMapSvg(list, selectedId)}</div>
            </div>
          </div>
          <div class="card mb-0">
            ${sel ? `
              <div class="card-header"><div><h3>${O.esc(sel.name)}</h3><p>${O.esc(sel.type)} • ${O.esc(sel.zone)} Zone</p></div><span class="badge badge-success">Open Now</span></div>
              <div class="card-inner">
                <div class="doc-grid">
                  <div class="doc-row"><span>Address</span><strong>${O.esc(sel.address)}</strong></div>
                  <div class="doc-row"><span>Pincode</span><strong class="mono">${O.esc(sel.pincode)}</strong></div>
                  <div class="doc-row"><span>Hours</span><strong>${O.esc(sel.hours)}</strong></div>
                  <div class="doc-row"><span>Phone</span><strong>${O.esc(sel.phone)}</strong></div>
                  <div class="doc-row"><span>Est. Distance</span><strong>${(Math.hypot(sel.x - 50, sel.y - 50) * 0.24 + 0.8).toFixed(1)} km from hub</strong></div>
                  <div class="doc-row"><span>Counters</span><strong>${sel.counters} active desks</strong></div>
                </div>
                <div class="chip-list mb-3">${sel.services.map((sv) => `<span class="badge badge-neutral">${O.esc(sv)}</span>`).join('')}</div>
                <div class="btn-group">
                  <button class="btn btn-primary btn-sm" id="dirBtn">${O.icon('mapPin', 14)} Directions</button>
                  <button class="btn btn-secondary btn-sm" onclick="Officely.navigate('appointment-booking')">Book Slot</button>
                </div>
                <div class="divider"></div>
                <div class="text-xs fw-700 mb-2">OFFICES IN VIEW</div>
                <div style="display:flex;flex-direction:column;gap:6px;max-height:170px;overflow-y:auto">
                  ${list.map((o) => `<button class="btn btn-xs ${o.id === sel.id ? 'btn-navy' : 'btn-secondary'}" style="justify-content:space-between" data-select-office="${O.esc(o.id)}"><span>${O.esc(o.name)}</span><span class="mono">${O.esc(o.zone)}</span></button>`).join('')}
                </div>
              </div>
            ` : '<div class="empty-state">No offices in this zone.</div>'}
          </div>
        </div>
      `;

      main.querySelectorAll('[data-mapz]').forEach((b) => b.onclick = () => { zone = b.dataset.mapz; draw(); });
      main.querySelectorAll('[data-select-office]').forEach((el) => el.onclick = () => { selectedId = el.dataset.selectOffice; draw(); });
      const dir = main.querySelector('#dirBtn');
      if (dir && sel) dir.onclick = () => O.openModal({
        title: 'Route Directions — ' + sel.name,
        subtitle: sel.address + ' - ' + sel.pincode,
        body: `
          <div class="timeline">
            <div class="timeline-item done"><span class="timeline-dot"></span><div class="timeline-title">Start at City Central Hub</div><div class="timeline-meta">Head toward ${O.esc(sel.zone)} Zone arterial road.</div></div>
            <div class="timeline-item current"><span class="timeline-dot"></span><div class="timeline-title">Proceed via Main Civic Corridor</div><div class="timeline-meta">Estimated travel: ${Math.round(Math.hypot(sel.x - 50, sel.y - 50) * 0.7 + 6)} mins by road.</div></div>
            <div class="timeline-item"><span class="timeline-dot"></span><div class="timeline-title">Arrive at ${O.esc(sel.name)}</div><div class="timeline-meta">Visitor parking & wheelchair ramp available at Gate 1.</div></div>
          </div>
        `
      });
    }
    draw();
  };

  /* #13 — Digital Birth Certificate Management */
  O.views['birth-certificate'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('birth-certificate', `<button class="btn btn-primary" id="regBirthBtn">${O.icon('plus', 15)} Register Birth</button>`)}
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Reg. No.</th><th>Child Details</th><th>Parents</th><th>Place of Birth</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${s.birthCerts.map((b) => `
                  <tr>
                    <td class="mono fw-600">${O.esc(b.id)}</td>
                    <td><div class="cell-title">${O.esc(b.childName)} (${O.esc(b.gender)})</div><div class="cell-sub">DOB: ${O.esc(b.dob)}</div></td>
                    <td><div>${O.esc(b.father)}</div><div class="cell-sub">& ${O.esc(b.mother)}</div></td>
                    <td><div>${O.esc(b.pob)}</div><div class="cell-sub">${O.esc(b.ward)}</div></td>
                    <td>${O.statusBadge(b.status)}</td>
                    <td>
                      <div class="btn-group">
                        <button class="btn btn-secondary btn-xs" data-print-bc="${O.esc(b.id)}">${O.icon('printer', 13)} Certificate</button>
                        ${isOfficer && b.status !== 'Issued' ? `<button class="btn btn-success btn-xs" data-issue-bc="${O.esc(b.id)}">Approve</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      main.querySelectorAll('[data-print-bc]').forEach((btn) => btn.onclick = () => {
        const b = s.birthCerts.find((x) => x.id === btn.dataset.printBc);
        O.showOfficialDoc({
          modalTitle: 'Digital Birth Certificate',
          heading: 'FORM 5 — DIGITAL BIRTH CERTIFICATE',
          subheading: 'Department of Public Health & Municipal Birth Registry',
          seal: b.status === 'Issued' ? 'OFFICIALLY REGISTERED' : 'PROVISIONAL',
          docId: b.id, hash: b.hash,
          fields: [
            { label: 'Name of Child', value: b.childName },
            { label: 'Gender', value: b.gender },
            { label: 'Date of Birth', value: b.dob },
            { label: 'Place of Birth', value: b.pob },
            { label: 'Name of Father', value: b.father },
            { label: 'Name of Mother', value: b.mother },
            { label: 'Registration Date', value: b.regDate },
            { label: 'Municipal Ward', value: b.ward }
          ],
          note: 'Issued under the Registration of Births & Deaths Act. Verifiable via Module #08.'
        });
      });
      main.querySelectorAll('[data-issue-bc]').forEach((btn) => btn.onclick = () => {
        const b = s.birthCerts.find((x) => x.id === btn.dataset.issueBc);
        b.status = 'Issued'; b.hash = O.genHash('BC');
        O.save(); O.toast(`Birth certificate ${b.id} issued!`, 'success'); draw();
      });
      main.querySelector('#regBirthBtn').onclick = () => {
        O.openModal({
          title: 'New Birth Registration Entry',
          body: `
            <form id="bcForm" class="form-grid">
              <div class="form-field"><label>Child Name *</label><input name="childName" class="input" required></div>
              <div class="form-field"><label>Gender</label><select name="gender" class="select"><option>Male</option><option>Female</option><option>Other</option></select></div>
              <div class="form-field"><label>Date of Birth *</label><input name="dob" type="date" class="input" required value="${O.today()}"></div>
              <div class="form-field"><label>Ward</label><input name="ward" class="input" value="Ward 12"></div>
              <div class="form-field"><label>Father's Name *</label><input name="father" class="input" required></div>
              <div class="form-field"><label>Mother's Name *</label><input name="mother" class="input" required></div>
              <div class="form-field full"><label>Hospital / Place of Birth *</label><input name="pob" class="input" required placeholder="Hospital name & address"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveBc">Register Birth</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveBc').onclick = () => {
              const f = body.querySelector('#bcForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              const id = 'BC-2026-' + Math.floor(420 + Math.random() * 550);
              s.birthCerts.unshift({ id, childName: d.childName, gender: d.gender, dob: d.dob, pob: d.pob, father: d.father, mother: d.mother, ward: d.ward, status: 'Pending Verification', regDate: O.today(), hash: 'PENDING-' + id.slice(-3) });
              O.save(); O.closeModal(); O.toast(`Birth registration ${id} saved.`, 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #14 — Online Ration Card Service Portal */
  O.views['ration-card'] = function (main) {
    const s = O.state;
    let q = '';

    function draw() {
      const list = s.rationCards.filter((r) => !q || (r.id + ' ' + r.holder + ' ' + r.type).toLowerCase().includes(q.toLowerCase()));
      main.innerHTML = `
        ${O.moduleHeader('ration-card', `<button class="btn btn-primary" id="newRcBtn">${O.icon('plus', 15)} Apply New Ration Card</button>`)}
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="rcQ" value="${O.esc(q)}" placeholder="Search ration card number, family head, category..."></div>
        </div>
        <div class="grid-cards">
          ${list.map((r) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div>
                  <div class="mono text-xs text-muted">${O.esc(r.id)} • ${O.esc(r.shopCode)}</div>
                  <h3 class="entity-card-title">${O.esc(r.holder)}</h3>
                  <span class="badge badge-info mt-2">${O.esc(r.type)}</span>
                </div>
                ${O.statusBadge(r.status)}
              </div>
              <div class="text-xs text-muted">${O.esc(r.address)}</div>
              <div>
                <div class="text-xs fw-700 mb-2">MONTHLY PDS QUOTA (DRAWN / ENTITLED)</div>
                ${[['Rice', r.riceDrawn, r.riceQuota, 'kg'], ['Wheat', r.wheatDrawn, r.wheatQuota, 'kg'], ['Sugar', r.sugarDrawn, r.sugarQuota, 'kg'], ['Cooking Oil', r.oilDrawn, r.oilQuota, 'L']].map(([lbl, d, qt, u]) => `
                  <div style="margin-bottom:6px">
                    <div class="flex-between text-xs"><span>${lbl}</span><span class="mono">${d}/${qt} ${u}</span></div>
                    <div class="progress success" style="height:6px"><span style="width:${Math.min(100, Math.round((d / Math.max(1, qt)) * 100))}%"></span></div>
                  </div>
                `).join('')}
              </div>
              <div class="text-xs"><strong>Members (${r.members.length}):</strong> ${O.esc(r.members.join(', '))}</div>
              <div class="entity-card-foot">
                <button class="btn btn-secondary btn-xs" data-add-mem="${O.esc(r.id)}">+ Add Member</button>
                <button class="btn btn-primary btn-xs" data-rc-card="${O.esc(r.id)}">${O.icon('printer', 13)} Smart Card</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
      main.querySelector('#rcQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#rcQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelectorAll('[data-add-mem]').forEach((b) => b.onclick = () => {
        const r = s.rationCards.find((x) => x.id === b.dataset.addMem);
        O.openModal({
          title: 'Add Family Member — ' + r.id,
          body: `<div class="form-field"><label>Member Name, Relation & Age</label><input id="memName" class="input" placeholder="e.g., Meera B. (Daughter, 14)"></div>`,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveMem">Add Member</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveMem').onclick = () => {
              const v = body.querySelector('#memName').value.trim();
              if (!v) return;
              r.members.push(v); r.riceQuota += 5;
              O.save(); O.closeModal(); O.toast('Member added & monthly quota recalculated.', 'success'); draw();
            };
          }
        });
      });
      main.querySelectorAll('[data-rc-card]').forEach((b) => b.onclick = () => {
        const r = s.rationCards.find((x) => x.id === b.dataset.rcCard);
        O.showOfficialDoc({
          modalTitle: 'Digital Smart Ration Card',
          heading: 'SMART FAMILY RATION CARD (PDS)',
          subheading: 'Department of Food & Civil Supplies',
          seal: r.status.toUpperCase(),
          docId: r.id, hash: 'PDS-VERIFIED-' + r.shopCode,
          fields: [
            { label: 'Head of Family', value: r.holder },
            { label: 'Card Category', value: r.type },
            { label: 'Fair Price Shop', value: r.shopCode },
            { label: 'Total Members', value: String(r.members.length) },
            { label: 'Address', value: r.address },
            { label: 'Members List', value: r.members.join('; ') }
          ]
        });
      });
      main.querySelector('#newRcBtn').onclick = () => {
        O.openModal({
          title: 'Apply for New Smart Ration Card',
          body: `
            <form id="rcForm" class="form-grid">
              <div class="form-field"><label>Head of Family *</label><input name="holder" class="input" required></div>
              <div class="form-field"><label>Card Category</label><select name="type" class="select"><option>PHH (Priority Household)</option><option>AAY (Antyodaya Anna)</option><option>NPHH (Non-Priority)</option></select></div>
              <div class="form-field full"><label>Residential Address *</label><input name="address" class="input" required></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveRc">Submit Application</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveRc').onclick = () => {
              const f = body.querySelector('#rcForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.rationCards.unshift({ id: 'RC-TN-' + Math.floor(440400 + Math.random() * 500), holder: d.holder, type: d.type, shopCode: 'PDS-CBE-008', address: d.address, status: 'Verification Pending', members: [d.holder + ' (Head)'], riceQuota: 12, riceDrawn: 0, sugarQuota: 1, sugarDrawn: 0, oilQuota: 1, oilDrawn: 0, wheatQuota: 3, wheatDrawn: 0 });
              O.save(); O.closeModal(); O.toast('Ration card application submitted!', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #15 — Government Pension Status Tracker */
  O.views['pension-tracker'] = function (main) {
    const s = O.state;
    let q = '';

    function draw() {
      const list = s.pensions.filter((p) => !q || (p.id + ' ' + p.name + ' ' + p.type).toLowerCase().includes(q.toLowerCase()));
      main.innerHTML = `
        ${O.moduleHeader('pension-tracker', `<button class="btn btn-secondary" onclick="Officely.navigate('grievance-registration')">Report Pension Issue</button>`)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Active Pensioners</span><span class="kpi-icon success">${O.icon('users', 15)}</span></div><div class="kpi-value">${s.pensions.filter((p) => p.status === 'Active').length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Monthly Outlay</span><span class="kpi-icon">${O.icon('wallet', 15)}</span></div><div class="kpi-value">${O.currency(s.pensions.reduce((a, b) => a + b.monthly, 0))}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">DLC Action Needed</span><span class="kpi-icon danger">${O.icon('clock', 15)}</span></div><div class="kpi-value">${s.pensions.filter((p) => p.dlcStatus !== 'Verified').length}</div><div class="kpi-sub">Renew Digital Life Certificate</div></div>
        </div>
        <div class="toolbar"><div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="penQ" value="${O.esc(q)}" placeholder="Search PPO number, pensioner name, category..."></div></div>
        <div class="grid-cards">
          ${list.map((p) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div>
                  <span class="mono text-xs text-muted">${O.esc(p.id)}</span>
                  <h3 class="entity-card-title">${O.esc(p.name)}</h3>
                  <span class="text-xs text-muted">${O.esc(p.type)}</span>
                </div>
                ${O.statusBadge(p.status)}
              </div>
              <div class="doc-grid mb-0" style="font-size:12.5px">
                <div class="doc-row"><span>Monthly Amount</span><strong>${O.currency(p.monthly)}</strong></div>
                <div class="doc-row"><span>Bank Account</span><strong class="mono">${O.esc(p.bank)}</strong></div>
                <div class="doc-row"><span>Last Credited</span><strong>${O.esc(p.lastPaid)}</strong></div>
                <div class="doc-row"><span>Life Cert (DLC)</span><strong>${O.esc(p.dlcStatus)} (${O.esc(p.dlcExpiry)})</strong></div>
              </div>
              <div class="entity-card-foot">
                <button class="btn btn-secondary btn-xs" data-hist-pen="${O.esc(p.id)}">DBT History</button>
                ${p.dlcStatus !== 'Verified' ? `<button class="btn btn-success btn-xs" data-dlc-pen="${O.esc(p.id)}">Renew DLC Now</button>` : '<span class="badge badge-success">DLC Valid</span>'}
              </div>
            </div>
          `).join('')}
        </div>
      `;
      main.querySelector('#penQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#penQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelectorAll('[data-dlc-pen]').forEach((b) => b.onclick = () => {
        const p = s.pensions.find((x) => x.id === b.dataset.dlcPen);
        p.dlcStatus = 'Verified'; p.dlcExpiry = '2027-12-30'; p.status = 'Active';
        O.logActivity(`Digital Life Certificate renewed for ${p.id}`, 'pension-tracker');
        O.save(); O.toast(`DLC verified & pension resumed for ${p.name}!`, 'success'); draw();
      });
      main.querySelectorAll('[data-hist-pen]').forEach((b) => b.onclick = () => {
        const p = s.pensions.find((x) => x.id === b.dataset.histPen);
        O.openModal({
          title: 'Pension Disbursement History',
          subtitle: `${p.name} • ${p.id}`,
          body: `<table class="data-table"><thead><tr><th>Month</th><th>Amount</th><th>DBT Ref</th><th>Status</th></tr></thead><tbody>${p.history.map((h) => `<tr><td>${O.esc(h.month)}</td><td class="fw-600">${O.currency(h.amount)}</td><td class="mono">${O.esc(h.ref)}</td><td>${O.statusBadge(h.status)}</td></tr>`).join('')}</tbody></table>`
        });
      });
    }
    draw();
  };

  /* #16 — Public Welfare Scheme Management */
  O.views['welfare-management'] = function (main) {
    const s = O.state;
    function draw() {
      const totBudget = s.welfarePrograms.reduce((a, b) => a + b.budget, 0);
      const totUsed = s.welfarePrograms.reduce((a, b) => a + b.utilized, 0);
      main.innerHTML = `
        ${O.moduleHeader('welfare-management', `<button class="btn btn-primary" id="addBenBtn">${O.icon('plus', 15)} Enroll Beneficiary</button>`)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Total Allocation</span><span class="kpi-icon">${O.icon('heartHand', 15)}</span></div><div class="kpi-value">${O.currency(totBudget)}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Budget Utilized</span><span class="kpi-icon success">${O.icon('wallet', 15)}</span></div><div class="kpi-value">${Math.round((totUsed / totBudget) * 100)}%</div><div class="kpi-sub">${O.currency(totUsed)} disbursed</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Active Beneficiaries</span><span class="kpi-icon purple">${O.icon('users', 15)}</span></div><div class="kpi-value">${s.welfarePrograms.reduce((a, b) => a + b.enrolled, 0)}</div></div>
        </div>
        <div class="grid-cards mb-4">
          ${s.welfarePrograms.map((w) => {
            const pct = Math.round((w.utilized / w.budget) * 100);
            return `
              <div class="entity-card">
                <div class="entity-card-head"><div><span class="badge badge-info mb-2">${O.esc(w.dept)}</span><h3 class="entity-card-title">${O.esc(w.name)}</h3></div>${O.statusBadge(w.status)}</div>
                <div>
                  <div class="flex-between text-xs mb-2"><span>Budget Utilization</span><strong class="mono">${pct}%</strong></div>
                  <div class="progress ${pct > 85 ? 'warning' : 'success'}"><span style="width:${pct}%"></span></div>
                  <div class="flex-between text-xs text-muted mt-2"><span>${O.currency(w.utilized)}</span><span>of ${O.currency(w.budget)}</span></div>
                </div>
                <div class="entity-card-foot"><span class="text-xs text-muted">${w.enrolled} / ${w.targetCount} enrolled</span><span class="badge badge-neutral">DBT Enabled</span></div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="card">
          <div class="card-header"><div><h3>DBT Beneficiary Disbursement Queue</h3><p>Approve & trigger Direct Benefit Transfers</p></div></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Beneficiary</th><th>Welfare Program</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${s.welfareBeneficiaries.map((b) => `
                  <tr>
                    <td class="mono fw-600">${O.esc(b.id)}</td>
                    <td class="fw-600">${O.esc(b.name)}</td>
                    <td>${O.esc(b.program)}</td>
                    <td class="fw-700">${O.currency(b.amount)}</td>
                    <td>${O.statusBadge(b.dbtStatus)}</td>
                    <td>${b.dbtStatus !== 'Disbursed' ? `<button class="btn btn-success btn-xs" data-dbt="${O.esc(b.id)}">Release DBT</button>` : `<span class="text-xs text-muted">${O.esc(b.date)}</span>`}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      main.querySelectorAll('[data-dbt]').forEach((b) => b.onclick = () => {
        const ben = s.welfareBeneficiaries.find((x) => x.id === b.dataset.dbt);
        ben.dbtStatus = 'Disbursed'; ben.date = O.today();
        O.save(); O.toast(`DBT released for ${ben.name} (${O.currency(ben.amount)}).`, 'success'); draw();
      });
      main.querySelector('#addBenBtn').onclick = () => {
        O.openModal({
          title: 'Enroll Welfare Beneficiary',
          body: `
            <form id="benForm" class="form-grid">
              <div class="form-field"><label>Beneficiary Name *</label><input name="name" class="input" required></div>
              <div class="form-field"><label>Grant Amount (₹) *</label><input name="amount" type="number" class="input" required value="12000"></div>
              <div class="form-field full"><label>Welfare Program</label><select name="program" class="select">${s.welfarePrograms.map((w) => `<option>${O.esc(w.name)}</option>`).join('')}</select></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveBen">Enroll</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveBen').onclick = () => {
              const f = body.querySelector('#benForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.welfareBeneficiaries.unshift({ id: 'BEN-' + Math.floor(310 + Math.random() * 680), name: d.name, program: d.program, amount: Number(d.amount) || 0, dbtStatus: 'Pending Approval', date: O.today() });
              const prog = s.welfarePrograms.find((w) => w.name === d.program);
              if (prog) prog.enrolled += 1;
              O.save(); O.closeModal(); O.toast('Beneficiary enrolled in DBT queue.', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #17 — Digital Land Record Management */
  O.views['land-records'] = function (main) {
    const s = O.state;
    let q = '';

    function draw() {
      const list = s.landRecords.filter((l) => !q || (l.surveyNo + ' ' + l.pattaNo + ' ' + l.village + ' ' + l.owner).toLowerCase().includes(q.toLowerCase()));
      main.innerHTML = `
        ${O.moduleHeader('land-records', `<button class="btn btn-primary" id="mutBtn">${O.icon('plus', 15)} Request Land Mutation</button>`)}
        <div class="toolbar"><div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="lndQ" value="${O.esc(q)}" placeholder="Search Survey No., Patta No., village, owner..."></div></div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Survey / Patta</th><th>Village & Taluk</th><th>Owner & Area</th><th>Guideline Val.</th><th>Encumbrance</th><th>Action</th></tr></thead>
              <tbody>
                ${list.map((l) => `
                  <tr>
                    <td><div class="mono fw-700">${O.esc(l.surveyNo)}</div><div class="cell-sub mono">${O.esc(l.pattaNo)}</div></td>
                    <td><div class="cell-title">${O.esc(l.village)}</div><div class="cell-sub">${O.esc(l.taluk)}</div></td>
                    <td><div class="cell-title">${O.esc(l.owner)}</div><div class="cell-sub">${O.esc(l.area)} • ${O.esc(l.classification)}</div></td>
                    <td class="fw-600">${O.currency(l.guidelineVal)}</td>
                    <td>${O.statusBadge(l.encumbrance)} <div class="mt-2">${O.statusBadge(l.mutationStatus)}</div></td>
                    <td><button class="btn btn-secondary btn-xs" data-lnd-ext="${O.esc(l.id)}">${O.icon('printer', 13)} Patta Extract</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      main.querySelector('#lndQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#lndQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelectorAll('[data-lnd-ext]').forEach((b) => b.onclick = () => {
        const l = s.landRecords.find((x) => x.id === b.dataset.lndExt);
        O.showOfficialDoc({
          modalTitle: 'Digital Patta / Land Extract',
          heading: 'DIGITAL LAND RECORD (PATTA / CHITTA EXTRACT)',
          subheading: `${l.taluk} • Land Survey & Settlement Department`,
          seal: l.encumbrance === 'Clear' ? 'CLEAR TITLE' : 'ENCUMBRANCE NOTED',
          docId: l.id, hash: l.hash,
          fields: [
            { label: 'Survey Number', value: l.surveyNo },
            { label: 'Patta / Khata No.', value: l.pattaNo },
            { label: 'Village / Taluk', value: l.village + ', ' + l.taluk },
            { label: 'Registered Owner', value: l.owner },
            { label: 'Extent / Area', value: l.area },
            { label: 'Land Classification', value: l.classification },
            { label: 'Guideline Value', value: O.currency(l.guidelineVal) },
            { label: 'Encumbrance Status', value: l.encumbrance }
          ]
        });
      });
      main.querySelector('#mutBtn').onclick = () => {
        O.openModal({
          title: 'Submit Land Mutation / Ownership Update',
          body: `
            <form id="mutForm" class="form-grid">
              <div class="form-field"><label>Survey Number *</label><input name="surveyNo" class="input" required placeholder="e.g., 142/3B"></div>
              <div class="form-field"><label>Village *</label><input name="village" class="input" required></div>
              <div class="form-field"><label>New Owner Name *</label><input name="owner" class="input" required></div>
              <div class="form-field"><label>Area / Extent *</label><input name="area" class="input" required placeholder="e.g., 2,400 Sq.ft"></div>
              <div class="form-field"><label>Taluk</label><select name="taluk" class="select"><option>North Taluk</option><option>South Taluk</option><option>West Taluk</option><option>Central Taluk</option></select></div>
              <div class="form-field"><label>Classification</label><select name="classification" class="select"><option>Residential Plot</option><option>Agricultural (Wet)</option><option>Commercial</option></select></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveMut">Submit Mutation</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveMut').onclick = () => {
              const f = body.querySelector('#mutForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.landRecords.unshift({ id: 'LND-2026-' + Math.floor(710 + Math.random() * 280), surveyNo: d.surveyNo, pattaNo: 'PAT-' + Math.floor(9100 + Math.random() * 800), village: d.village, taluk: d.taluk, owner: d.owner, area: d.area, classification: d.classification, guidelineVal: 3200000, encumbrance: 'Clear', mutationStatus: 'Mutation Pending', hash: 'PENDING-LR' });
              O.save(); O.closeModal(); O.toast('Land mutation request submitted.', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };
})(window.Officely = window.Officely || {});
