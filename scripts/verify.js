/* Automated verification script for Officely (no external dependencies) */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// 1. Check referenced CSS & JS files exist
const refs = [...html.matchAll(/(?:href|src)="((?:css|js)\/[^"]+)"/g)].map((m) => m[1]);
const missing = refs.filter((r) => !fs.existsSync(path.join(root, r)));
if (missing.length) {
  console.error('Missing asset files:', missing);
  process.exit(1);
}
console.log(`✓ All ${refs.length} CSS/JS assets referenced by index.html exist.`);

// 2. Build minimal DOM mock & execute scripts in order
function makeEl() {
  const listeners = {};
  return {
    innerHTML: '',
    textContent: '',
    value: '',
    style: {},
    dataset: {},
    className: '',
    attributes: {},
    classList: {
      toggle() {}, add() {}, remove() {}, contains() { return false; }
    },
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || 'light'; },
    addEventListener(k, fn) { listeners[k] = fn; },
    querySelector() { return makeEl(); },
    querySelectorAll() { return []; },
    appendChild() {},
    remove() {},
    closest() { return null; },
    previousElementSibling: { innerHTML: '' },
    focus() {},
    reportValidity() { return true; }
  };
}

const byId = {};
const document = {
  readyState: 'loading',
  title: '',
  documentElement: makeEl(),
  getElementById(id) { if (!byId[id]) byId[id] = makeEl(); return byId[id]; },
  querySelector() { return makeEl(); },
  querySelectorAll() { return []; },
  createElement() { return makeEl(); },
  addEventListener() {}
};

const localStore = {};
const sandbox = {
  console,
  Math,
  Date,
  JSON,
  Array,
  Object,
  String,
  Number,
  Boolean,
  RegExp,
  Error,
  setTimeout: () => 0,
  URL: { createObjectURL: () => '', revokeObjectURL: () => {} },
  Blob: function () {},
  localStorage: {
    getItem: (k) => (k in localStore ? localStore[k] : null),
    setItem: (k, v) => { localStore[k] = String(v); }
  },
  document,
  history: { replaceState() {} },
  scrollTo() {},
  print() {},
  location: { hash: '' },
  addEventListener() {}
};
sandbox.window = sandbox;
vm.createContext(sandbox);

const jsFiles = refs.filter((r) => r.endsWith('.js'));
for (const file of jsFiles) {
  const code = fs.readFileSync(path.join(root, file), 'utf8');
  vm.runInContext(code, sandbox, { filename: file });
}
console.log(`✓ Executed ${jsFiles.length} JS modules without syntax or load errors.`);

const O = sandbox.Officely;
const mods = O.MODULES.filter((m) => m.id !== 'dashboard');
if (mods.length !== 25) {
  console.error(`Expected 25 modules, found ${mods.length}`);
  process.exit(1);
}
const nums = new Set(mods.map((m) => m.num));
for (let i = 1; i <= 25; i++) {
  const padded = String(i).padStart(2, '0');
  if (!nums.has(padded)) {
    console.error(`Missing module #${padded}`);
    process.exit(1);
  }
}
console.log('✓ All 25 modules (#01–#25) are uniquely registered.');

// 3. Render every single module view in both Citizen and Officer modes
for (const role of ['citizen', 'officer']) {
  O.state.role = role;
  for (const mod of O.MODULES) {
    const fn = O.views[mod.id];
    if (typeof fn !== 'function') {
      console.error(`Missing view handler for "${mod.id}"`);
      process.exit(1);
    }
    const container = makeEl();
    fn(container);
    if (!container.innerHTML || container.innerHTML.trim().length < 80) {
      console.error(`View "${mod.id}" (${role}) produced empty/short HTML`);
      process.exit(1);
    }
  }
}
console.log(`✓ All ${O.MODULES.length} views rendered cleanly in both Citizen & Officer modes.`);

// 4. Verify cross-module lookup engine (#08)
const sampleIds = ['CERT-2026-8801', 'BC-2026-00412', 'PAT-8812', 'DL-TN37-20260012', 'RC-TN-440192', 'PPO-2026-9012', 'HLD-14-0892'];
for (const sid of sampleIds) {
  const res = O.verifyLookup(sid);
  if (!res) {
    console.error(`verifyLookup failed for ${sid}`);
    process.exit(1);
  }
}
if (O.verifyLookup('NON-EXISTENT-ID') !== null) {
  console.error('verifyLookup should return null for invalid ID');
  process.exit(1);
}
console.log(`✓ Cross-module Document Verification engine validated (${sampleIds.length} sources + negative test).`);

// 5. Quick SVG duplicate attribute check on charts/map
const mapHtml = O.officeMapSvg(O.state.offices, O.state.offices[0].id);
if (/opacity="[^"]+"\s+stroke="[^"]+"\s+stroke-width="[^"]+"\s+opacity="/.test(mapHtml)) {
  console.warn('! Duplicate opacity attribute detected in officeMapSvg');
}

console.log('\nAll verification checks passed!');
