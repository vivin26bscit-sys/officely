/* Officely — Citizen Services, Health, Utilities, Jobs & Smart Office (#18 to #25) */
(function (O) {
  O.views = O.views || {};

  /* #18 — Online Driving Licence Application */
  O.views['driving-licence'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('driving-licence', `
          <button class="btn btn-secondary" id="dlQuizBtn">Road Sign Readiness Check</button>
          <button class="btn btn-primary" id="newDlBtn">${O.icon('plus', 15)} Apply for Licence</button>
        `)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Applications</span><span class="kpi-icon">${O.icon('car', 15)}</span></div><div class="kpi-value">${s.drivingLicences.length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Licences Issued</span><span class="kpi-icon success">${O.icon('shieldCheck', 15)}</span></div><div class="kpi-value">${s.drivingLicences.filter((d) => d.status === 'Issued').length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Scheduled Track Tests</span><span class="kpi-icon warning">${O.icon('calendar', 15)}</span></div><div class="kpi-value">${s.drivingLicences.filter((d) => d.status === 'Test Scheduled').length}</div></div>
        </div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Application / DL No.</th><th>Applicant</th><th>Type & Vehicle Class</th><th>Test Slot</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${s.drivingLicences.map((d) => `
                  <tr>
                    <td class="mono fw-600">${O.esc(d.id)}</td>
                    <td><div class="cell-title">${O.esc(d.applicant)}</div><div class="cell-sub">DOB: ${O.esc(d.dob)}</div></td>
                    <td><div>${O.esc(d.appType)}</div><div class="chip-list mt-2">${d.classes.map((c) => `<span class="badge badge-info">${O.esc(c)}</span>`).join('')}</div></td>
                    <td><div>${O.esc(d.testDate)}</div><div class="cell-sub">${O.esc(d.testSlot)}</div></td>
                    <td>${O.statusBadge(d.status)}</td>
                    <td>
                      <div class="btn-group">
                        <button class="btn btn-secondary btn-xs" data-print-dl="${O.esc(d.id)}">${O.icon('printer', 13)} Preview</button>
                        ${isOfficer && d.status !== 'Issued' ? `<button class="btn btn-success btn-xs" data-issue-dl="${O.esc(d.id)}">Issue DL</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      main.querySelectorAll('[data-print-dl]').forEach((b) => b.onclick = () => {
        const d = s.drivingLicences.find((x) => x.id === b.dataset.printDl);
        O.showOfficialDoc({
          modalTitle: 'Digital Driving Licence',
          heading: 'MOTOR VEHICLES DEPARTMENT — ' + d.appType.toUpperCase(),
          subheading: d.rto,
          seal: d.status === 'Issued' ? 'VALID LICENCE' : 'APPLICATION COPY',
          docId: d.id, hash: d.hash,
          fields: [
            { label: 'Licence Holder', value: d.applicant },
            { label: 'Date of Birth', value: d.dob },
            { label: 'Vehicle Classes', value: d.classes.join(', ') },
            { label: 'Issuing RTO', value: d.rto },
            { label: 'Test Date & Slot', value: d.testDate + ' ' + d.testSlot },
            { label: 'Current Status', value: d.status }
          ]
        });
      });
      main.querySelectorAll('[data-issue-dl]').forEach((b) => b.onclick = () => {
        const d = s.drivingLicences.find((x) => x.id === b.dataset.issueDl);
        d.status = 'Issued'; d.hash = O.genHash('DL');
        O.save(); O.toast(`Driving Licence ${d.id} issued!`, 'success'); draw();
      });
      main.querySelector('#dlQuizBtn').onclick = () => {
        O.openModal({
          title: 'Quick Learner Licence Readiness Check',
          subtitle: 'Answer 2 basic road rule questions',
          body: `
            <div class="mb-3">
              <div class="fw-600 mb-2">1. An octagonal red traffic sign always indicates:</div>
              <select id="q1" class="select"><option value="0">No Parking</option><option value="1">Mandatory STOP</option><option value="0">Hospital Ahead</option></select>
            </div>
            <div>
              <div class="fw-600 mb-2">2. Valid Learner's Licence must be held for how many days before permanent DL test?</div>
              <select id="q2" class="select"><option value="0">7 days</option><option value="1">30 days</option><option value="0">90 days</option></select>
            </div>
            <div id="qRes" class="mt-3"></div>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Close</button><button class="btn btn-primary" id="chkQ">Check Score</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#chkQ').onclick = () => {
              const score = Number(body.querySelector('#q1').value) + Number(body.querySelector('#q2').value);
              body.querySelector('#qRes').innerHTML = `<div class="verify-box ${score === 2 ? 'valid' : 'invalid'}"><strong>Score: ${score}/2</strong> — ${score === 2 ? 'You are ready for the Learner Licence theory test!' : 'Review road signs and MV rules before your test.'}</div>`;
            };
          }
        });
      };
      main.querySelector('#newDlBtn').onclick = () => {
        O.openModal({
          title: 'Online Driving Licence Application',
          body: `
            <form id="dlForm" class="form-grid">
              <div class="form-field"><label>Applicant Name *</label><input name="applicant" class="input" required></div>
              <div class="form-field"><label>Date of Birth *</label><input name="dob" type="date" class="input" required value="2003-04-12"></div>
              <div class="form-field"><label>Application Type</label><select name="appType" class="select"><option>Learner Licence (LL)</option><option>Permanent DL</option><option>DL Renewal</option><option>Duplicate DL</option><option>International Permit</option></select></div>
              <div class="form-field"><label>Vehicle Class</label><select name="cls" class="select"><option>LMV</option><option>MCWG</option><option>MCWG, LMV</option><option>HMV</option></select></div>
              <div class="form-field"><label>Preferred Test Date</label><input name="testDate" type="date" class="input" value="2027-01-15"></div>
              <div class="form-field"><label>Track Slot</label><select name="testSlot" class="select"><option>10:00 AM</option><option>11:30 AM</option><option>02:00 PM</option><option>03:30 PM</option></select></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveDl">Submit Application</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveDl').onclick = () => {
              const f = body.querySelector('#dlForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              const id = 'DL-TN37-2026' + Math.floor(1000 + Math.random() * 8999);
              s.drivingLicences.unshift({ id, applicant: d.applicant, dob: d.dob, appType: d.appType, classes: d.cls.split(',').map((x) => x.trim()), rto: 'Regional Transport Office (East)', testDate: d.testDate, testSlot: d.testSlot, status: 'Test Scheduled', hash: 'PENDING-DL' });
              O.save(); O.closeModal(); O.toast(`DL application ${id} submitted!`, 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #19 — Government Hospital Directory */
  O.views['hospital-directory'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';
    let q = '', type = 'All';

    function draw() {
      const list = s.hospitals.filter((h) => {
        const mQ = !q || (h.name + ' ' + h.specialties.join(' ') + ' ' + h.zone).toLowerCase().includes(q.toLowerCase());
        const mT = type === 'All' || h.type === type;
        return mQ && mT;
      });
      const totalGen = s.hospitals.reduce((a, b) => a + b.generalBeds, 0);
      const totalIcu = s.hospitals.reduce((a, b) => a + b.icuBeds, 0);

      main.innerHTML = `
        ${O.moduleHeader('hospital-directory', `<span class="badge badge-danger" style="font-size:12.5px;padding:7px 12px">Emergency Ambulance: 108</span>`)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Public Hospitals</span><span class="kpi-icon">${O.icon('hospital', 15)}</span></div><div class="kpi-value">${s.hospitals.length}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">General Beds Open</span><span class="kpi-icon success">${O.icon('check', 15)}</span></div><div class="kpi-value">${totalGen}</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">ICU Beds Available</span><span class="kpi-icon warning">${O.icon('heartHand', 15)}</span></div><div class="kpi-value">${totalIcu}</div></div>
        </div>
        <div class="toolbar">
          <div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="hspQ" value="${O.esc(q)}" placeholder="Search hospital, specialty (e.g. Cardiology, NICU)..."></div>
          <select class="select" id="hspType">${['All', 'Tertiary Hospital', 'CHC', 'PHC', 'Specialty'].map((t) => `<option ${t === type ? 'selected' : ''}>${t}</option>`).join('')}</select>
        </div>
        <div class="grid-cards">
          ${list.map((h) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div><span class="badge badge-info mb-2">${O.esc(h.type)} • ${O.esc(h.zone)}</span><h3 class="entity-card-title">${O.esc(h.name)}</h3></div>
              </div>
              <div class="entity-card-meta"><span><strong>Phone:</strong> ${O.esc(h.phone)}</span><span><strong>Ambulance:</strong> ${O.esc(h.ambulance)}</span></div>
              <div class="bed-row">
                <div class="bed-chip"><strong>${h.generalBeds}</strong><span>General</span></div>
                <div class="bed-chip"><strong>${h.icuBeds}</strong><span>ICU</span></div>
                <div class="bed-chip"><strong>${h.maternityBeds}</strong><span>Maternity</span></div>
                <div class="bed-chip"><strong>${h.emergencyBeds}</strong><span>ER</span></div>
              </div>
              <div class="chip-list">${h.specialties.map((sp) => `<span class="badge badge-neutral">${O.esc(sp)}</span>`).join('')}</div>
              <div class="text-xs"><strong>Blood Bank:</strong> ${Object.entries(h.blood).map(([g, n]) => `${g}: ${n}`).join(' • ')}</div>
              ${isOfficer ? `<div class="entity-card-foot"><button class="btn btn-secondary btn-xs" data-bed-hsp="${O.esc(h.id)}">Update Bed Count</button></div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
      main.querySelector('#hspQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#hspQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelector('#hspType').onchange = (e) => { type = e.target.value; draw(); };
      main.querySelectorAll('[data-bed-hsp]').forEach((b) => b.onclick = () => {
        const h = s.hospitals.find((x) => x.id === b.dataset.bedHsp);
        O.openModal({
          title: 'Update Available Beds — ' + h.name,
          body: `
            <form id="bedForm" class="form-grid">
              <div class="form-field"><label>General Beds</label><input name="generalBeds" type="number" class="input" value="${h.generalBeds}"></div>
              <div class="form-field"><label>ICU Beds</label><input name="icuBeds" type="number" class="input" value="${h.icuBeds}"></div>
              <div class="form-field"><label>Maternity Beds</label><input name="maternityBeds" type="number" class="input" value="${h.maternityBeds}"></div>
              <div class="form-field"><label>Emergency Beds</label><input name="emergencyBeds" type="number" class="input" value="${h.emergencyBeds}"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveBed">Update Beds</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveBed').onclick = () => {
              const d = Object.fromEntries(new FormData(body.querySelector('#bedForm')).entries());
              h.generalBeds = Number(d.generalBeds); h.icuBeds = Number(d.icuBeds);
              h.maternityBeds = Number(d.maternityBeds); h.emergencyBeds = Number(d.emergencyBeds);
              O.save(); O.closeModal(); O.toast('Hospital bed counts refreshed.', 'success'); draw();
            };
          }
        });
      });
    }
    draw();
  };

  /* #20 — Public Feedback Collection System */
  O.views['feedback-system'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';
    let ratingVal = 5;

    function draw() {
      const avg = (s.feedbacks.reduce((a, b) => a + b.rating, 0) / Math.max(1, s.feedbacks.length)).toFixed(1);
      const dist = [5, 4, 3, 2, 1].map((n) => ({ label: n + ' Star', value: s.feedbacks.filter((f) => f.rating === n).length, color: n >= 4 ? '#0f766e' : n === 3 ? '#d97706' : '#dc2626' }));

      main.innerHTML = `
        ${O.moduleHeader('feedback-system', '')}
        <div class="grid-2" style="align-items:start">
          <div class="card mb-0">
            <div class="card-header"><div><h3>Share Citizen Feedback</h3><p>Rate your experience with any government office or online portal</p></div></div>
            <div class="card-inner">
              <form id="fbForm" class="form-grid">
                <div class="form-field"><label>Your Name *</label><input name="citizen" class="input" required placeholder="Citizen name"></div>
                <div class="form-field"><label>Service Used</label><input name="service" class="input" value="Digital Certificates"></div>
                <div class="form-field full"><label>Office / Hospital</label><select name="target" class="select">${s.offices.map((o) => `<option>${O.esc(o.name)}</option>`).join('')}${s.hospitals.map((h) => `<option>${O.esc(h.name)}</option>`).join('')}</select></div>
                <div class="form-field full">
                  <label>Satisfaction Rating</label>
                  <div class="star-picker" id="starPicker">
                    ${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-st="${n}" class="${n <= ratingVal ? 'lit' : ''}">★</button>`).join('')}
                  </div>
                </div>
                <div class="form-field full"><label>Comment *</label><textarea name="comment" class="textarea" required placeholder="What went well or what should we improve?"></textarea></div>
                <div class="form-field full"><button class="btn btn-primary" type="submit">Submit Feedback</button></div>
              </form>
            </div>
          </div>

          <div class="card mb-0">
            <div class="card-header"><div><h3>Citizen Satisfaction Overview</h3><p>Average CSAT Score</p></div><span class="badge badge-success" style="font-size:15px">★ ${avg} / 5.0</span></div>
            <div class="card-inner">
              ${O.barChartSvg(dist)}
              <div class="divider"></div>
              <div class="feed-list">
                ${s.feedbacks.map((f) => `
                  <div class="feed-item" style="flex-direction:column;gap:5px">
                    <div class="flex-between" style="width:100%"><strong>${O.esc(f.citizen)}</strong><span class="stars">${'★'.repeat(f.rating)}${'☆'.repeat(5 - f.rating)}</span></div>
                    <div class="text-xs text-muted">${O.esc(f.target)} • ${O.esc(f.service)} • ${O.esc(f.date)}</div>
                    <div class="text-sm">${O.esc(f.comment)}</div>
                    ${f.reply ? `<div class="text-xs" style="background:var(--bg-subtle);padding:6px 10px;border-radius:6px;border-left:3px solid var(--primary)"><strong>Official Reply:</strong> ${O.esc(f.reply)}</div>` : (isOfficer ? `<button class="btn btn-secondary btn-xs" data-reply-fb="${O.esc(f.id)}">Post Reply</button>` : '')}
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      main.querySelectorAll('[data-st]').forEach((b) => b.onclick = () => {
        ratingVal = Number(b.dataset.st);
        main.querySelectorAll('[data-st]').forEach((x) => x.classList.toggle('lit', Number(x.dataset.st) <= ratingVal));
      });
      main.querySelector('#fbForm').onsubmit = (e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.target).entries());
        s.feedbacks.unshift({ id: 'FB-' + Math.floor(520 + Math.random() * 450), citizen: d.citizen, target: d.target, service: d.service, rating: ratingVal, tags: ['Verified'], comment: d.comment, date: O.today(), reply: '' });
        O.save(); O.toast('Thank you! Your feedback has been recorded.', 'success'); draw();
      };
      main.querySelectorAll('[data-reply-fb]').forEach((b) => b.onclick = () => {
        const f = s.feedbacks.find((x) => x.id === b.dataset.replyFb);
        O.openModal({
          title: 'Official Response to ' + f.citizen,
          body: `<textarea id="repTxt" class="textarea" placeholder="Write official acknowledgement or action taken..."></textarea>`,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveRep">Publish Reply</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveRep').onclick = () => {
              f.reply = body.querySelector('#repTxt').value.trim();
              O.save(); O.closeModal(); O.toast('Official response published.', 'success'); draw();
            };
          }
        });
      });
    }
    draw();
  };

  /* #21 — Online Water Tax Payment Portal */
  O.views['water-tax'] = function (main) {
    const s = O.state;
    let calcUnits = 22;

    function slabCalc(units) {
      let u = Number(units) || 0, bill = 60; // base meter charge
      if (u <= 15) bill += u * 6;
      else if (u <= 30) bill += 15 * 6 + (u - 15) * 14;
      else bill += 15 * 6 + 15 * 14 + (u - 30) * 26;
      return Math.round(bill);
    }

    function draw() {
      const sel = s.waterBills[0];
      main.innerHTML = `
        ${O.moduleHeader('water-tax', `<button class="btn btn-secondary" id="leakBtn">Report Pipe Leak</button>`)}
        <div class="grid-2" style="align-items:start">
          <div class="card mb-0">
            <div class="card-header"><div><h3>6-Month Consumption Trend</h3><p>Consumer ${O.esc(sel.consumerId)} — ${O.esc(sel.owner)}</p></div><span class="badge badge-info">KL (1000 L)</span></div>
            <div class="card-inner">${O.columnChartSvg(['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], sel.history, '#0284c7', ' KL')}</div>
          </div>
          <div class="card mb-0">
            <div class="card-header"><div><h3>Water Tariff Slab Calculator</h3><p>Estimate monthly bill instantly</p></div></div>
            <div class="card-inner">
              <div class="form-field mb-3">
                <label>Estimated Monthly Usage: <strong class="mono">${calcUnits} KL</strong></label>
                <input type="range" id="unitRange" min="1" max="80" value="${calcUnits}" style="width:100%">
              </div>
              <div class="verify-box flex-between">
                <div><div class="text-xs text-muted">ESTIMATED BILL (incl. ₹60 meter fee)</div><div style="font-size:24px;font-weight:800" id="estBill">${O.currency(slabCalc(calcUnits))}</div></div>
                <div class="text-xs text-muted text-right">0–15 KL: ₹6/KL<br>16–30 KL: ₹14/KL<br>31+ KL: ₹26/KL</div>
              </div>
            </div>
          </div>
        </div>
        <div class="card mt-4">
          <div class="card-header"><div><h3>Consumer Water Bills</h3><p>Pay dues & download printable receipts</p></div></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Bill / Consumer ID</th><th>Owner & Address</th><th>Meter Reading</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${s.waterBills.map((w) => `
                  <tr>
                    <td><div class="mono fw-600">${O.esc(w.id)}</div><div class="cell-sub mono">${O.esc(w.consumerId)}</div></td>
                    <td><div class="cell-title">${O.esc(w.owner)}</div><div class="cell-sub">${O.esc(w.address)}</div></td>
                    <td>${w.units} KL <div class="cell-sub">Prev: ${w.prevUnits} KL (${O.esc(w.month)})</div></td>
                    <td class="fw-700">${O.currency(w.amount)}</td>
                    <td>${O.statusBadge(w.status)}</td>
                    <td>
                      <div class="btn-group">
                        ${w.status !== 'Paid' ? `<button class="btn btn-primary btn-xs" data-pay-wtr="${O.esc(w.id)}">Pay Bill</button>` : ''}
                        <button class="btn btn-secondary btn-xs" data-rcp-wtr="${O.esc(w.id)}">${O.icon('printer', 13)} Receipt</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      main.querySelector('#unitRange').oninput = (e) => {
        calcUnits = Number(e.target.value);
        main.querySelector('#estBill').textContent = O.currency(slabCalc(calcUnits));
        e.target.previousElementSibling.innerHTML = `Estimated Monthly Usage: <strong class="mono">${calcUnits} KL</strong>`;
      };
      main.querySelectorAll('[data-pay-wtr]').forEach((b) => b.onclick = () => {
        const w = s.waterBills.find((x) => x.id === b.dataset.payWtr);
        w.status = 'Paid'; w.paidOn = O.today();
        O.logActivity(`Water bill ${w.id} paid (${O.currency(w.amount)})`, 'water-tax');
        O.save(); O.toast(`Water bill ${w.id} paid!`, 'success'); draw();
      });
      main.querySelectorAll('[data-rcp-wtr]').forEach((b) => b.onclick = () => {
        const w = s.waterBills.find((x) => x.id === b.dataset.rcpWtr);
        O.showOfficialDoc({
          modalTitle: 'Water Tax Bill / Receipt',
          heading: 'MUNICIPAL WATER SUPPLY & TAX RECEIPT',
          subheading: 'Online Water Tax Payment Portal',
          seal: w.status === 'Paid' ? 'PAID' : 'DUE',
          docId: w.id, hash: w.status === 'Paid' ? O.genHash('WTR') : 'DUE-' + w.consumerId,
          fields: [
            { label: 'Consumer ID', value: w.consumerId },
            { label: 'Consumer Name', value: w.owner },
            { label: 'Billing Month', value: w.month },
            { label: 'Consumption', value: w.units + ' KL' },
            { label: 'Amount', value: O.currency(w.amount) },
            { label: 'Status', value: w.status === 'Paid' ? 'Paid on ' + w.paidOn : w.status }
          ]
        });
      });
      main.querySelector('#leakBtn').onclick = () => {
        O.navigate('service-requests');
        O.toast('Use "New Civic Request" to report a pipe leak or water disruption.', 'info');
      };
    }
    draw();
  };

  /* #22 — Digital Property Record System */
  O.views['property-records'] = function (main) {
    const s = O.state;
    let q = '';

    function draw() {
      const list = s.properties.filter((p) => !q || (p.holdingNo + ' ' + p.owner + ' ' + p.address + ' ' + p.id).toLowerCase().includes(q.toLowerCase()));
      main.innerHTML = `
        ${O.moduleHeader('property-records', '')}
        <div class="toolbar"><div class="toolbar-search">${O.icon('search', 15)}<input class="input" id="prpQ" value="${O.esc(q)}" placeholder="Search Holding No., owner name, address..."></div></div>
        <div class="card">
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Holding / ID</th><th>Owner & Chain</th><th>Property Details</th><th>Valuation</th><th>Tax & Transfer</th><th>Action</th></tr></thead>
              <tbody>
                ${list.map((p) => `
                  <tr>
                    <td><div class="mono fw-700">${O.esc(p.holdingNo)}</div><div class="cell-sub mono">${O.esc(p.id)}</div></td>
                    <td><div class="cell-title">${O.esc(p.owner)}</div><div class="cell-sub">Prev: ${O.esc(p.prevOwner)}</div></td>
                    <td><div>${O.esc(p.type)} • ${O.esc(p.builtUp)}</div><div class="cell-sub">${O.esc(p.address)} (${O.esc(p.zone)})</div></td>
                    <td class="fw-600">${O.currency(p.valuation)}</td>
                    <td>${O.statusBadge(p.taxStatus)} <div class="mt-2">${p.transferStatus !== 'None' ? O.statusBadge(p.transferStatus) : ''}</div></td>
                    <td>
                      <div class="btn-group">
                        <button class="btn btn-secondary btn-xs" data-prp-ext="${O.esc(p.id)}">${O.icon('printer', 13)} Extract</button>
                        ${p.transferStatus === 'None' ? `<button class="btn btn-primary btn-xs" data-prp-tr="${O.esc(p.id)}">Transfer</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      main.querySelector('#prpQ').oninput = (e) => { q = e.target.value; draw(); const el = main.querySelector('#prpQ'); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      main.querySelectorAll('[data-prp-tr]').forEach((b) => b.onclick = () => {
        const p = s.properties.find((x) => x.id === b.dataset.prpTr);
        p.transferStatus = 'Transfer Requested';
        O.save(); O.toast(`Title transfer requested for ${p.holdingNo}.`, 'success'); draw();
      });
      main.querySelectorAll('[data-prp-ext]').forEach((b) => b.onclick = () => {
        const p = s.properties.find((x) => x.id === b.dataset.prpExt);
        O.showOfficialDoc({
          modalTitle: 'Digital Property Record Extract',
          heading: 'URBAN PROPERTY OWNERSHIP & VALUATION EXTRACT',
          subheading: 'Digital Property Record System • Sub-Registrar / Municipal',
          seal: 'VERIFIED HOLDING',
          docId: p.id, hash: p.hash,
          fields: [
            { label: 'Holding Number', value: p.holdingNo },
            { label: 'Current Owner', value: p.owner },
            { label: 'Previous Owner', value: p.prevOwner },
            { label: 'Property Type', value: p.type },
            { label: 'Built-up / Plot Area', value: p.builtUp + ' / ' + p.plotArea },
            { label: 'Guideline Valuation', value: O.currency(p.valuation) },
            { label: 'Property Tax Status', value: p.taxStatus },
            { label: 'Zone & Address', value: p.address + ' (' + p.zone + ')' }
          ]
        });
      });
    }
    draw();
  };

  /* #23 — Government Job Notification Portal */
  O.views['job-notifications'] = function (main) {
    const s = O.state;
    let tab = 'open';

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('job-notifications', '')}
        <div class="tabs">
          <button class="tab-btn ${tab === 'open' ? 'active' : ''}" data-jtab="open">Active Notifications (${s.jobs.length})</button>
          <button class="tab-btn ${tab === 'apps' ? 'active' : ''}" data-jtab="apps">My Applications (${s.jobApplications.length})</button>
        </div>
        ${tab === 'open' ? `
          <div class="grid-cards">
            ${s.jobs.map((j) => `
              <div class="entity-card">
                <div class="entity-card-head">
                  <div><span class="badge badge-info mb-2">${O.esc(j.dept)}</span><h3 class="entity-card-title">${O.esc(j.title)}</h3></div>
                  ${O.statusBadge(j.status)}
                </div>
                <div class="entity-card-meta">
                  <span><strong>Vacancies:</strong> ${j.vacancies} posts</span>
                  <span><strong>Pay Scale:</strong> ${O.esc(j.payScale)}</span>
                  <span><strong>Qualification:</strong> ${O.esc(j.qualification)}</span>
                  <span><strong>Closes:</strong> ${O.esc(j.closingDate)}</span>
                </div>
                <div class="entity-card-foot">
                  <span class="text-xs text-muted">${O.esc(j.location)}</span>
                  ${j.applied ? '<span class="badge badge-success">Applied ✓</span>' : `<button class="btn btn-primary btn-xs" data-apply-job="${O.esc(j.id)}">Apply Online</button>`}
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="card">
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>App ID</th><th>Post Applied</th><th>Applicant</th><th>Qualification</th><th>Applied On</th><th>Status</th></tr></thead>
                <tbody>
                  ${s.jobApplications.map((a) => `<tr><td class="mono fw-600">${O.esc(a.id)}</td><td class="fw-600">${O.esc(a.title)}</td><td>${O.esc(a.applicant)}<div class="cell-sub">${O.esc(a.email)}</div></td><td>${O.esc(a.qualification)}</td><td>${O.esc(a.date)}</td><td>${O.statusBadge(a.status)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `}
      `;
      main.querySelectorAll('[data-jtab]').forEach((b) => b.onclick = () => { tab = b.dataset.jtab; draw(); });
      main.querySelectorAll('[data-apply-job]').forEach((b) => b.onclick = () => {
        const j = s.jobs.find((x) => x.id === b.dataset.applyJob);
        O.openModal({
          title: 'Apply — ' + j.title,
          subtitle: `${j.dept} • ${j.vacancies} vacancies`,
          body: `
            <form id="jobForm" class="form-grid">
              <div class="form-field"><label>Full Name *</label><input name="applicant" class="input" required></div>
              <div class="form-field"><label>Email *</label><input name="email" type="email" class="input" required></div>
              <div class="form-field full"><label>Highest Qualification *</label><input name="qualification" class="input" required value="${O.esc(j.qualification)}"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveJobApp">Submit Application</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveJobApp').onclick = () => {
              const f = body.querySelector('#jobForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              j.applied = true;
              const id = 'JAPP-' + Math.floor(910 + Math.random() * 88);
              s.jobApplications.unshift({ id, jobId: j.id, title: j.title, applicant: d.applicant, qualification: d.qualification, email: d.email, date: O.today(), status: 'Submitted' });
              O.logActivity(`Applied for ${j.title} (${id})`, 'job-notifications');
              O.save(); O.closeModal(); O.toast(`Application ${id} submitted!`, 'success'); tab = 'apps'; draw();
            };
          }
        });
      });
    }
    draw();
  };

  /* #24 — Online Scholarship Application Tracker */
  O.views['scholarship-tracker'] = function (main) {
    const s = O.state;
    const isOfficer = s.role === 'officer';
    const stageNames = ['Submitted', 'Institution Verification', 'District Approval', 'DBT Disbursed'];

    function draw() {
      main.innerHTML = `
        ${O.moduleHeader('scholarship-tracker', `<button class="btn btn-primary" id="newScholBtn">${O.icon('plus', 15)} Apply Scholarship</button>`)}
        <div class="grid-cards">
          ${s.scholarships.map((sc) => `
            <div class="entity-card">
              <div class="entity-card-head">
                <div><span class="mono text-xs text-muted">${O.esc(sc.id)}</span><h3 class="entity-card-title">${O.esc(sc.student)}</h3><div class="text-xs text-muted">${O.esc(sc.scheme)}</div></div>
                ${O.statusBadge(sc.status)}
              </div>
              <div class="doc-grid mb-0" style="font-size:12px">
                <div class="doc-row"><span>Institution</span><strong>${O.esc(sc.institution)}</strong></div>
                <div class="doc-row"><span>Course</span><strong>${O.esc(sc.course)}</strong></div>
                <div class="doc-row"><span>Scholarship Amount</span><strong>${O.currency(sc.amount)}</strong></div>
                <div class="doc-row"><span>DBT Account</span><strong class="mono">${O.esc(sc.bank)}</strong></div>
              </div>
              <div class="mt-2">
                <div class="flex-between text-xs mb-2"><span>Progress</span><strong>Stage ${sc.stage + 1} / 4</strong></div>
                <div class="progress success"><span style="width:${((sc.stage + 1) / 4) * 100}%"></span></div>
                <div class="flex-between text-xs text-muted mt-2"><span>${stageNames[sc.stage]}</span><span>${O.esc(sc.date)}</span></div>
              </div>
              ${isOfficer && sc.stage < 3 ? `<div class="entity-card-foot"><button class="btn btn-success btn-xs" data-adv-schol="${O.esc(sc.id)}">Advance to ${stageNames[sc.stage + 1]}</button></div>` : ''}
            </div>
          `).join('')}
        </div>
      `;
      main.querySelectorAll('[data-adv-schol]').forEach((b) => b.onclick = () => {
        const sc = s.scholarships.find((x) => x.id === b.dataset.advSchol);
        sc.stage = Math.min(3, sc.stage + 1);
        sc.status = stageNames[sc.stage];
        O.save(); O.toast(`${sc.id} moved to ${sc.status}.`, 'success'); draw();
      });
      main.querySelector('#newScholBtn').onclick = () => {
        O.openModal({
          title: 'Submit Scholarship Application',
          body: `
            <form id="scholForm" class="form-grid">
              <div class="form-field"><label>Student Name *</label><input name="student" class="input" required></div>
              <div class="form-field"><label>Course *</label><input name="course" class="input" required placeholder="e.g., B.Sc IT"></div>
              <div class="form-field full"><label>Institution Name *</label><input name="institution" class="input" required></div>
              <div class="form-field"><label>Scheme</label><select name="scheme" class="select"><option>Post-Matric Merit Scholarship</option><option>Pre-Matric Support Grant</option><option>Technical Diploma Support Grant</option><option>Minority Higher Education Aid</option></select></div>
              <div class="form-field"><label>Expected Grant (₹)</label><input name="amount" type="number" class="input" value="20000"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveSchol">Submit Application</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveSchol').onclick = () => {
              const f = body.querySelector('#scholForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              s.scholarships.unshift({ id: 'SCHOL-2026-' + Math.floor(410 + Math.random() * 580), student: d.student, institution: d.institution, scheme: d.scheme, course: d.course, amount: Number(d.amount) || 20000, stage: 0, status: 'Submitted', date: O.today(), bank: 'Aadhaar-Linked DBT' });
              O.save(); O.closeModal(); O.toast('Scholarship application submitted!', 'success'); draw();
            };
          }
        });
      };
    }
    draw();
  };

  /* #25 — Smart Government Office Management System */
  O.views['smart-office'] = function (main) {
    const s = O.state;
    const so = s.smartOffice;
    let tab = 'queue';

    function draw() {
      const att = so.attendance;
      const pct = Math.round((att.present / att.total) * 100);
      main.innerHTML = `
        ${O.moduleHeader('smart-office', `<span class="badge badge-success" style="font-size:12px;padding:7px 12px">Smart Hub Online • ${pct}% Attendance</span>`)}
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Staff Present Today</span><span class="kpi-icon success">${O.icon('users', 15)}</span></div><div class="kpi-value">${att.present} / ${att.total}</div><div class="kpi-sub">${att.onField} on field • ${att.onLeave} on leave</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Citizens Waiting</span><span class="kpi-icon warning">${O.icon('clock', 15)}</span></div><div class="kpi-value">${so.counters.reduce((a, b) => a + b.waiting, 0)}</div><div class="kpi-sub">Across ${so.counters.length} counters</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Paperless e-Files</span><span class="kpi-icon">${O.icon('layers', 15)}</span></div><div class="kpi-value">${so.eFiles.length}</div><div class="kpi-sub">${so.eFiles.filter((f) => f.status === 'Pending Sign').length} awaiting signature</div></div>
          <div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Available Rooms</span><span class="kpi-icon purple">${O.icon('building', 15)}</span></div><div class="kpi-value">${so.rooms.filter((r) => r.status === 'Available').length} / ${so.rooms.length}</div></div>
        </div>
        <div class="tabs">
          <button class="tab-btn ${tab === 'queue' ? 'active' : ''}" data-sotab="queue">Live Token & Counter Board</button>
          <button class="tab-btn ${tab === 'efiles' ? 'active' : ''}" data-sotab="efiles">Paperless e-File Tracker</button>
          <button class="tab-btn ${tab === 'rooms' ? 'active' : ''}" data-sotab="rooms">Meeting Rooms & Halls</button>
        </div>
        ${tab === 'queue' ? `
          <div class="token-board">
            ${so.counters.map((c) => `
              <div class="token-card ${c.status === 'Active' ? 'serving' : ''}">
                <div class="flex-between mb-2"><span class="mono text-xs fw-700">${O.esc(c.id)}</span>${O.statusBadge(c.status)}</div>
                <div class="token-code">${O.esc(c.currentToken)}</div>
                <div class="fw-600 mt-2 text-sm">${O.esc(c.name)}</div>
                <div class="text-xs text-muted mb-3">${O.esc(c.officer)} • ${c.waiting} waiting</div>
                <button class="btn btn-primary btn-xs" style="width:100%" data-next-tok="${O.esc(c.id)}">Call Next Token</button>
              </div>
            `).join('')}
          </div>
        ` : tab === 'efiles' ? `
          <div class="card">
            <div class="card-header"><div><h3>Digital e-File / Dak Movement</h3><p>Paperless file approvals and inter-department routing</p></div><button class="btn btn-primary btn-xs" id="addFileBtn">+ Route New e-File</button></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>File ID</th><th>Subject</th><th>Movement</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${so.eFiles.map((f) => `
                    <tr>
                      <td class="mono fw-600">${O.esc(f.id)}</td>
                      <td><div class="cell-title">${O.esc(f.subject)}</div><div class="cell-sub">Updated ${O.esc(f.updated)}</div></td>
                      <td>${O.esc(f.from)} → <strong>${O.esc(f.to)}</strong></td>
                      <td>${O.statusBadge(f.priority)}</td>
                      <td>${O.statusBadge(f.status)}</td>
                      <td>${f.status !== 'Approved' ? `<button class="btn btn-success btn-xs" data-app-file="${O.esc(f.id)}">Approve</button>` : '<span class="text-xs text-muted">Signed</span>'}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : `
          <div class="grid-cards">
            ${so.rooms.map((r) => `
              <div class="entity-card">
                <div class="entity-card-head"><div><h3 class="entity-card-title">${O.esc(r.name)}</h3><span class="text-xs text-muted">Capacity: ${r.capacity} seats</span></div>${O.statusBadge(r.status)}</div>
                <div class="text-sm"><strong>Allocation:</strong> ${O.esc(r.bookedBy)}</div>
                <div class="text-xs text-muted">Slot: ${O.esc(r.slot)}</div>
                <div class="entity-card-foot">
                  <button class="btn ${r.status === 'Available' ? 'btn-primary' : 'btn-secondary'} btn-xs" data-tog-rm="${O.esc(r.id)}">${r.status === 'Available' ? 'Reserve Hall' : 'Release Hall'}</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      `;

      main.querySelectorAll('[data-sotab]').forEach((b) => b.onclick = () => { tab = b.dataset.sotab; draw(); });
      main.querySelectorAll('[data-next-tok]').forEach((b) => b.onclick = () => {
        const c = so.counters.find((x) => x.id === b.dataset.nextTok);
        const parts = c.currentToken.split('-');
        c.currentToken = parts[0] + '-' + (Number(parts[1]) + 1);
        c.waiting = Math.max(0, c.waiting - 1);
        c.status = 'Active';
        O.save(); O.toast(`Counter ${c.id} now serving Token ${c.currentToken}`, 'info'); draw();
      });
      main.querySelectorAll('[data-app-file]').forEach((b) => b.onclick = () => {
        const f = so.eFiles.find((x) => x.id === b.dataset.appFile);
        f.status = 'Approved'; f.updated = 'Just now';
        O.save(); O.toast(`e-File ${f.id} digitally approved.`, 'success'); draw();
      });
      const addF = main.querySelector('#addFileBtn');
      if (addF) addF.onclick = () => {
        O.openModal({
          title: 'Route New Paperless e-File',
          body: `
            <form id="efForm" class="form-grid">
              <div class="form-field full"><label>File Subject *</label><input name="subject" class="input" required placeholder="e.g., Ward 9 Library Solar Upgrade Approval"></div>
              <div class="form-field"><label>From Wing</label><input name="from" class="input" value="Smart Office Cell"></div>
              <div class="form-field"><label>To Desk</label><input name="to" class="input" value="Collectorate Desk"></div>
            </form>
          `,
          footer: `<button class="btn btn-secondary" data-modal-close>Cancel</button><button class="btn btn-primary" id="saveEf">Dispatch e-File</button>`,
          onMount: (body, footer) => {
            footer.querySelector('#saveEf').onclick = () => {
              const f = body.querySelector('#efForm');
              if (!f.reportValidity()) return;
              const d = Object.fromEntries(new FormData(f).entries());
              so.eFiles.unshift({ id: 'EFL-2026-' + Math.floor(92 + Math.random() * 90), subject: d.subject, from: d.from, to: d.to, priority: 'Medium', status: 'Pending Sign', updated: 'Just now' });
              O.save(); O.closeModal(); O.toast('e-File dispatched.', 'success'); draw();
            };
          }
        });
      };
      main.querySelectorAll('[data-tog-rm]').forEach((b) => b.onclick = () => {
        const r = so.rooms.find((x) => x.id === b.dataset.togRm);
        if (r.status === 'Available') { r.status = 'Reserved'; r.bookedBy = 'Department Review'; r.slot = '03:00 PM - 04:30 PM'; }
        else { r.status = 'Available'; r.bookedBy = 'Available'; r.slot = 'Open'; }
        O.save(); draw();
      });
    }
    draw();
  };
})(window.Officely = window.Officely || {});
