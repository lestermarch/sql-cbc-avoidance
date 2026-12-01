const paths = {
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  shield: '<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z"/><path d="m8 12 3 3 5-6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  network: '<rect x="8" y="2" width="8" height="6" rx="1"/><rect x="2" y="17" width="7" height="5" rx="1"/><rect x="15" y="17" width="7" height="5" rx="1"/><path d="M12 8v5M5 17v-4h14v4"/>',
  key: '<circle cx="8" cy="8" r="5"/><path d="m12 12 9 9M16 16l3-3M19 19l3-3"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M12 7h5M12 18h5"/>',
  code: '<path d="m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18"/>',
  activity: '<path d="M2 12h5l3-9 4 18 3-9h5"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/>',
  people: '<circle cx="9" cy="7" r="4"/><path d="M2 22v-4a7 7 0 0 1 14 0v4M17 3a4 4 0 0 1 0 8M22 22v-4a7 7 0 0 0-4-6"/>',
  document: '<path d="M5 2h10l4 4v16H5ZM14 2v5h5M8 11h8M8 15h8M8 19h5"/>',
  scale: '<path d="M12 3v18M5 21h14M3 7l9-3 9 3M5 7l-4 9h8ZM19 7l-4 9h8Z"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  route: '<circle cx="5" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="M8 5h8a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h8"/>',
  layers: '<path d="m12 2 10 6-10 6L2 8ZM2 12l10 6 10-6M2 16l10 6 10-6"/>',
  moon: '<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2"/>',
  motion: '<path d="M2 7h7M2 12h4M2 17h7"/><circle cx="16" cy="12" r="6"/><path d="m15 9 3 3-3 3"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  fullscreen: '<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>'
};

export function icon(name, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.shield}</svg>`;
}

const tile = (symbol, title, subtitle, extra = '') =>
  `<div class="viz-tile ${extra}"><span class="viz-icon">${icon(symbol)}</span><strong>${title}</strong><small>${subtitle}</small></div>`;

const flow = () => '<div class="flow-line"><span></span><i></i><i></i><i></i></div>';

function overview(index) {
  return `<div class="overview-viz">
    <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
    <div class="core"><span class="core-icon">${icon('database')}</span><strong>SQL</strong><small>YOUR ENCRYPTION ACTION PLAN</small></div>
    <div class="orbit-label orbit-top">${icon('network')}<strong>In transit</strong><span>TLS connections</span></div>
    <div class="orbit-label orbit-left">${icon('database')}<strong>At rest</strong><span>TDE &amp; backups</span></div>
    <div class="orbit-label orbit-right">${icon('lock')}<strong>In columns</strong><span>Always Encrypted</span></div>
    <div class="overview-verdict">${icon(index === 1 ? 'route' : 'shield')}<span>${['Record the service and encryption feature.', 'Use modern TLS. Keep TDE.', 'Test before production.'][index]}</span></div>
  </div>`;
}

function layers(index) {
  const labels = [
    ['network', 'TLS', 'Client to server', 'Check the selected cipher'],
    ['database', 'Azure SQL TDE', 'Database files & backups', 'No documented GCM switch'],
    ['server', 'SQL Server TDE', 'Native database encryption', 'AES_256 is not a mode switch'],
    ['lock', 'Always Encrypted', 'Selected column values', 'CBC + HMAC authentication'],
    ['code', 'Application', 'Encrypt before SQL', 'Review the code and library']
  ];
  return `<div class="layers-viz"><div class="mini-client">${icon('code')}<span>YOUR APPLICATION</span></div>
    ${flow()}<div class="layer-stack">${labels.map(([symbol, title, subtitle, status], i) =>
      `<div class="layer-band ${index === i ? 'is-selected' : ''}"><span class="band-number">0${i + 1}</span>${icon(symbol)}<div><strong>${title}</strong><small>${subtitle}</small></div><span class="band-status">${status}</span></div>`).join('')}</div>
    <p class="viz-footnote">Connections, files and columns need separate encryption checks.</p></div>`;
}

function oracle(index) {
  const authenticated = index === 1;
  return `<div class="oracle-viz">
    <div class="viz-topline"><span class="pill ${authenticated ? 'positive' : ''}">${authenticated ? 'CHECK BEFORE DECRYPTION' : index === 2 ? 'CHECK THE INPUT AND RESPONSE' : 'HOW UNSAFE DECRYPTION CAN LEAK DATA'}</span></div>
    <div class="cipher-message"><span class="cipher-label">ENCRYPTED DATA</span><div class="cipher-blocks"><span>7A</span><span>2F</span><span class="${authenticated ? 'rejected' : 'tampered'}">9C</span><span>41</span><span>D8</span></div><small>An attacker changes a block</small></div>
    ${flow()}
    <div class="auth-gate ${authenticated ? 'is-active' : ''}">${icon(authenticated ? 'shield' : 'search')}<div><strong>${authenticated ? 'Check for changes first' : index === 2 ? 'Can an attacker submit this?' : 'No check against changes'}</strong><small>${authenticated ? 'Reject the invalid MAC' : index === 2 ? 'Can they observe different results?' : 'Changed data reaches decryption'}</small></div><span class="gate-result">${authenticated ? 'STOP' : '?'}</span></div>
    <div class="decryptor ${authenticated ? 'is-blocked' : ''}">${icon('lock')}<div><strong>CBC decryption</strong><small>${authenticated ? 'Not reached for an invalid MAC' : 'The code checks padding'}</small></div></div>
    <div class="feedback ${authenticated ? 'safe-feedback' : ''}">${icon(authenticated ? 'check' : 'activity')}<span>${authenticated ? 'Rejected messages do not reach the padding check' : index === 2 ? 'The report must show the input and the revealing response' : 'Different errors or timings can disclose data'}</span></div>
    <p class="viz-footnote">This explains the risk. It does not show that SQL TDE has this flaw.</p>
  </div>`;
}

function controls(index) {
  const items = [
    ['network', 'Connection policy', 'Modern TLS + certificate validation', 'Protects the network path'],
    ['key', 'Key access', 'Permissions, rotation and recovery', 'Limits who can use keys'],
    ['lock', 'Column encryption', 'Separate keys from database access', 'Limits who can read values']
  ];
  return `<div class="controls-viz"><div class="control-target">${icon('shield')}<strong>Three changes to check</strong><small>Keep a test result for each</small></div>
    <div class="control-branches">${items.map(([symbol, title, subtitle, benefit], i) =>
      `<div class="control-branch ${i === index ? 'is-selected' : ''}">${flow()}${tile(symbol, title, subtitle)}<p>${benefit}</p></div>`).join('')}</div>
    <div class="boundary-note">${icon('search')}<span>${['Strict encryption does not guarantee TLS 1.3.', 'An HSM does not change CBC into GCM.', 'TDE alone does not exclude database administrators.'][index]}</span></div></div>`;
}

function defence(index) {
  const items = [
    ['network', '01', 'Network', 'Block unwanted connections'],
    ['people', '02', 'Identity', 'Limit what each account can do'],
    ['activity', '03', 'Operations', 'Check alerts, updates and backups']
  ];
  return `<div class="defence-viz"><div class="defence-top">${icon('database')}<strong>Your SQL data</strong><small>Use all three checks</small></div>
    <div class="defence-stack">${items.map(([symbol, number, title, subtitle], i) =>
      `<div class="defence-layer ${i === index ? 'is-selected' : ''}"><span>${number}</span>${icon(symbol)}<div><strong>${title}</strong><small>${subtitle}</small></div>${icon('check')}</div>`).join('')}</div>
    <div class="boundary-note">${icon('shield')}<span>Access controls reduce exposure.<br>Fix unsafe encryption code as well.</span></div></div>`;
}

function guidance(index) {
  return `<div class="guidance-viz"><div class="guidance-document"><div class="document-top">${icon(index === 1 ? 'scale' : 'document')}<span>PUBLIC GUIDANCE</span><span class="document-seal">UK</span></div>
    <p class="document-label">${['NCSC / TLS PROFILES', 'GOV.UK / SERVICE MANUAL', 'YOUR / DECISION RECORD'][index]}</p>
    <h3>${['Prefer AES-GCM.<br>Record any exception.', 'Match the controls<br>to your risk.', 'Keep TDE.<br>Improve TLS.'][index]}</h3>
    <div class="policy-line"><span>${icon('check')}</span><div><strong>${['Modern TLS profiles', 'Record the risk', 'Check each connection'][index]}</strong><small>${['Use GCM where supported', 'State who can do what to the data', 'Keep the selected TLS version and cipher'][index]}</small></div></div>
    <div class="policy-line"><span>${icon(index === 0 ? 'route' : 'shield')}</span><div><strong>${['TLS 1.2 CBC compatibility', 'Check the exact clause', 'Keep database encryption on'][index]}</strong><small>${['When AES-GCM is not supported', 'Contracts and local rules may be stricter', 'Test TDE, key recovery and access'][index]}</small></div></div>
    <div class="document-bottom">${['This TLS profile does not approve SQL TDE.', 'OFFICIAL data: seek specialist advice for higher classifications.', 'Test results. Approved exceptions. Review dates.'][index]}</div></div>
    <div class="guidance-verdict">${icon('scale')}<span>No blanket CBC removal rule in this guidance.<br><strong>Check your own contract and policy.</strong></span></div></div>`;
}

export function renderDiagram(type, index) {
  return ({ overview, layers, oracle, controls, defence, guidance }[type] || overview)(index);
}
