/* Officely — Crisp SVG Charts & Interactive District Office Map */
(function (O) {
  /* Horizontal Bar Chart */
  O.barChartSvg = function (items, opts) {
    const o = opts || {};
    const max = Math.max(1, ...items.map((d) => Number(d.value) || 0));
    const color = o.color || 'var(--primary)';
    return `
      <div style="display:flex;flex-direction:column;gap:11px">
        ${items.map((d) => {
          const pct = Math.round(((Number(d.value) || 0) / max) * 100);
          return `
            <div>
              <div class="flex-between text-sm mb-2" style="margin-bottom:4px">
                <span class="fw-600">${O.esc(d.label)}</span>
                <span class="mono text-muted">${O.esc(d.display != null ? d.display : d.value)}</span>
              </div>
              <div class="progress" style="height:10px">
                <span style="width:${pct}%;background:${d.color || color}"></span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  };

  /* Vertical Spark/Column Chart */
  O.columnChartSvg = function (labels, values, color, unit) {
    const w = 420, h = 150, padL = 26, padB = 26, padT = 16, padR = 12;
    const innerW = w - padL - padR;
    const innerH = h - padT - padB;
    const max = Math.max(1, ...values);
    const barW = Math.min(34, (innerW / values.length) * 0.56);
    const step = innerW / values.length;

    const bars = values.map((v, i) => {
      const bh = (v / max) * innerH;
      const x = padL + i * step + (step - barW) / 2;
      const y = padT + innerH - bh;
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(3, bh).toFixed(1)}" rx="4" fill="${color || '#0f62fe'}"/>
          <text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(11, y - 5).toFixed(1)}" text-anchor="middle" font-size="10" fill="var(--text-secondary)" font-weight="600">${v}${unit || ''}</text>
          <text x="${(x + barW / 2).toFixed(1)}" y="${h - 7}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${O.esc(labels[i])}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" style="max-height:175px;display:block" role="img" aria-label="Trend column chart">
        <line x1="${padL}" y1="${padT + innerH}" x2="${w - padR}" y2="${padT + innerH}" stroke="var(--border-strong)" stroke-width="1"/>
        ${bars}
      </svg>
    `;
  };

  /* Donut Ring Chart */
  O.donutChartSvg = function (segments, centerLabel, centerSub) {
    const total = Math.max(1, segments.reduce((s, x) => s + (Number(x.value) || 0), 0));
    const r = 48, cx = 64, cy = 64, circ = 2 * Math.PI * r;
    let offset = 0;
    const arcs = segments.map((seg) => {
      const frac = (Number(seg.value) || 0) / total;
      const dash = frac * circ;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="16" stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
      offset += dash;
      return el;
    }).join('');

    return `
      <div class="flex" style="align-items:center;gap:18px;flex-wrap:wrap">
        <svg viewBox="0 0 128 128" width="128" height="128" style="flex-shrink:0">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="16"/>
          ${arcs}
          <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text)">${O.esc(centerLabel)}</text>
          <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${O.esc(centerSub || '')}</text>
        </svg>
        <div style="display:flex;flex-direction:column;gap:7px;flex:1;min-width:140px">
          ${segments.map((seg) => `
            <div class="flex-between text-sm">
              <span class="flex" style="align-items:center;gap:7px">
                <span style="width:10px;height:10px;border-radius:3px;background:${seg.color};display:inline-block"></span>
                <span>${O.esc(seg.label)}</span>
              </span>
              <strong class="mono">${seg.value}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  /* Interactive Vector District Map for Office Location Finder (#12) */
  O.officeMapSvg = function (offices, selectedId) {
    const colorMap = {
      'Collectorate': '#163253',
      'Taluk Office': '#0f62fe',
      'Municipal': '#0f766e',
      'RTO': '#b45309',
      'Sub-Registrar': '#6d28d9',
      'Civil Supplies': '#0369a1',
      'Treasury': '#be123c',
      'e-Sevai': '#059669'
    };

    const pins = offices.map((off) => {
      const px = 40 + (off.x / 100) * 560;
      const py = 30 + (off.y / 100) * 320;
      const isSel = off.id === selectedId;
      const c = colorMap[off.type] || '#0f62fe';
      return `
        <g class="map-pin" data-select-office="${O.esc(off.id)}" transform="translate(${px.toFixed(1)}, ${py.toFixed(1)})">
          ${isSel ? `<circle r="22" fill="${c}" opacity="0.22"/><circle r="15" fill="none" stroke="${c}" stroke-width="2" opacity="0.8"/>` : ''}
          <circle r="${isSel ? 10 : 8}" fill="${c}" stroke="#fff" stroke-width="2.5"/>
          <rect x="-54" y="${isSel ? -33 : -29}" width="108" height="17" rx="4" fill="var(--surface)" stroke="${isSel ? c : 'var(--border)'}" stroke-width="${isSel ? 1.5 : 1}" opacity="0.96"/>
          <text y="${isSel ? -21 : -17}" text-anchor="middle" font-size="8.6" font-weight="700" fill="var(--text)">${O.esc(off.name.slice(0, 20))}${off.name.length > 20 ? '…' : ''}</text>
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 640 380" width="100%" style="display:block;min-height:340px" role="img" aria-label="Interactive District Government Office Map">
        <defs>
          <pattern id="gridMap" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--border)" stroke-width="0.6"/>
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#gridMap)"/>
        <!-- Zone polygons -->
        <path d="M70,40 L310,30 L570,55 L590,320 L315,355 L60,310 Z" fill="var(--primary-soft)" opacity="0.32" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="6 4"/>
        <!-- Arterial Roads -->
        <path d="M35,190 Q240,175 605,165" fill="none" stroke="var(--border-strong)" stroke-width="5" opacity="0.7"/>
        <path d="M300,25 Q310,190 340,360" fill="none" stroke="var(--border-strong)" stroke-width="5" opacity="0.7"/>
        <path d="M120,65 L520,315" fill="none" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.6"/>
        <path d="M120,310 L515,75" fill="none" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.6"/>
        <!-- Water Body -->
        <ellipse cx="485" cy="240" rx="54" ry="22" fill="#38bdf8" fill-opacity="0.18" stroke="#0284c7" stroke-width="1" stroke-opacity="0.45"/>
        <text x="485" y="244" text-anchor="middle" font-size="9" fill="#0369a1" opacity="0.8">Civic Lake</text>
        <!-- Zone Watermarks -->
        <text x="150" y="75" font-size="11" font-weight="700" fill="var(--text-muted)" opacity="0.55">NORTH ZONE</text>
        <text x="470" y="75" font-size="11" font-weight="700" fill="var(--text-muted)" opacity="0.55">EAST ZONE</text>
        <text x="95" y="265" font-size="11" font-weight="700" fill="var(--text-muted)" opacity="0.55">WEST ZONE</text>
        <text x="360" y="340" font-size="11" font-weight="700" fill="var(--text-muted)" opacity="0.55">SOUTH ZONE</text>
        ${pins}
      </svg>
    `;
  };
})(window.Officely = window.Officely || {});
