<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Chapter 11 Auto-Form Generator</title>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#f5f4f0;--surface:#fff;--surface2:#f0efe9;--border:#dddbd3;
  --accent:#1a1a2e;--accent2:#c8411a;--text:#1a1a1e;--muted:#7a7870;
  --green:#1a7a4a;--amber:#b85c00;--blue:#1a4a8a;
  --font:'IBM Plex Sans',sans-serif;--mono:'IBM Plex Mono',monospace;
}
html,body{height:100%;font-family:var(--font);background:var(--bg);color:var(--text);font-size:13px}
.app{display:flex;flex-direction:column;height:100vh;overflow:hidden}

/* Header */
.header{background:var(--accent);color:#fff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.header-title{font-size:13px;font-weight:600;letter-spacing:.04em}
.header-sub{font-size:10px;opacity:.6;margin-top:1px;font-family:var(--mono)}
.status-pill{font-size:10px;padding:3px 8px;border-radius:3px;background:rgba(255,255,255,.12);font-family:var(--mono);white-space:nowrap}

/* Steps */
.steps{display:flex;background:var(--surface);border-bottom:1px solid var(--border);flex-shrink:0}
.step{flex:1;padding:10px 14px;display:flex;align-items:center;gap:8px;border-right:1px solid var(--border);opacity:.45;transition:opacity .2s}
.step:last-child{border-right:none}
.step.active{opacity:1}.step.done{opacity:.75}
.step-num{width:20px;height:20px;border-radius:50%;background:var(--border);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;font-family:var(--mono);flex-shrink:0}
.step.active .step-num{background:var(--accent);color:#fff}
.step.done .step-num{background:var(--green);color:#fff}
.step-label{font-size:11px;font-weight:500}
.step-sub{font-size:10px;color:var(--muted)}

.main{flex:1;overflow:hidden;display:flex;min-height:0}

/* Upload */
#view-upload{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;gap:14px;overflow-y:auto}
.drop-area{width:100%;max-width:540px;border:2px dashed var(--border);border-radius:10px;padding:40px 24px;text-align:center;cursor:pointer;transition:all .2s;background:var(--surface)}
.drop-area:hover,.drop-area.dragover{border-color:var(--accent);background:rgba(26,26,46,.03)}
.drop-icon{font-size:40px;margin-bottom:12px;opacity:.35}
.drop-title{font-size:16px;font-weight:500;margin-bottom:6px}
.drop-sub{font-size:12px;color:var(--muted);line-height:1.65}
.drop-types{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:14px}
.type-tag{font-size:10px;padding:3px 8px;border-radius:3px;background:var(--surface2);border:1px solid var(--border);font-family:var(--mono);color:var(--muted)}
#file-input{display:none}
.upload-btn{padding:9px 22px;background:var(--accent);color:#fff;border:none;border-radius:5px;font-size:12px;font-weight:500;cursor:pointer;font-family:var(--font);margin-top:14px;transition:background .15s}
.upload-btn:hover{background:#2a2a4e}
.file-list{width:100%;max-width:540px}
.file-item{display:flex;align-items:center;gap:10px;padding:8px 12px;background:var(--surface);border:1px solid var(--border);border-radius:6px;margin-bottom:6px}
.file-icon{font-size:18px;flex-shrink:0}
.file-info{flex:1;min-width:0}
.file-name{font-size:12px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.file-meta{font-size:10px;color:var(--muted);font-family:var(--mono)}
.file-status{font-size:10px;padding:2px 6px;border-radius:3px;white-space:nowrap;background:#e8f5ee;color:var(--green)}
.remove-file{background:none;border:none;color:var(--muted);cursor:pointer;font-size:14px;padding:2px 4px}
.remove-file:hover{color:var(--accent2)}
.process-btn{padding:11px 26px;background:var(--accent2);color:#fff;border:none;border-radius:6px;font-size:13px;font-weight:500;cursor:pointer;font-family:var(--font);display:flex;align-items:center;gap:8px;transition:background .15s}
.process-btn:hover{background:#a83516}
.process-btn:disabled{opacity:.4;cursor:default;background:var(--muted)}

/* Extraction */
#view-extraction{flex:1;display:none;flex-direction:column;overflow:hidden}
.ex-header{padding:10px 16px;border-bottom:1px solid var(--border);background:var(--surface);display:flex;align-items:center;justify-content:space-between;flex-shrink:0}
.ex-title{font-size:12px;font-weight:600}
.ex-body{flex:1;overflow-y:auto;padding:16px;display:flex;gap:14px;flex-wrap:wrap;align-content:flex-start}
.data-col{flex:1;min-width:250px;display:flex;flex-direction:column;gap:10px}
.data-card{background:var(--surface);border:1px solid var(--border);border-radius:7px;overflow:hidden}
.dc-header{padding:8px 12px;background:var(--surface2);border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between}
.dc-title{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em}
.dc-badge{font-size:9px;padding:2px 6px;border-radius:3px;font-family:var(--mono)}
.badge-extracted{background:#e8f5ee;color:var(--green)}
.badge-pending{background:#fff3e0;color:var(--amber)}
.badge-missing{background:#fee;color:var(--accent2)}
.dc-body{padding:10px 12px}
.dc-row{display:flex;justify-content:space-between;align-items:baseline;padding:3px 0;border-bottom:1px solid var(--surface2)}
.dc-row:last-child{border-bottom:none}
.dc-label{font-size:11px;color:var(--muted);flex-shrink:0;margin-right:8px}
.dc-value{font-size:11px;font-weight:500;font-family:var(--mono);text-align:right;word-break:break-word}
.dc-value.missing{color:var(--accent2);font-style:italic}

/* Forms */
#view-forms{flex:1;display:none;overflow:hidden}
.forms-and-ai{display:flex;height:100%;overflow:hidden}
.forms-panel{flex:1;display:flex;flex-direction:column;overflow:hidden}
.forms-nav{display:flex;padding:10px 16px;background:var(--surface);border-bottom:1px solid var(--border);flex-wrap:wrap;gap:4px;flex-shrink:0}
.form-tab{font-size:11px;padding:5px 12px;border:1px solid var(--border);border-radius:4px;cursor:pointer;background:var(--surface2);color:var(--muted);font-family:var(--font);transition:all .15s}
.form-tab.active{background:var(--accent);color:#fff;border-color:var(--accent)}
.form-tab.ready{border-color:var(--green);color:var(--green)}
.forms-body{flex:1;overflow-y:auto;padding:16px}
.form-output{background:var(--surface);border:1px solid var(--border);border-radius:7px;overflow:hidden}
.fo-header{padding:10px 14px;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px}
.fo-title{font-size:12px;font-weight:600}
.fo-actions{display:flex;gap:6px}
.fo-btn{font-size:10px;padding:3px 9px;border-radius:3px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;font-family:var(--font);transition:background .15s}
.fo-btn:hover{background:rgba(255,255,255,.25)}
.fo-content{padding:14px;font-size:12px;line-height:1.75;white-space:pre-wrap;font-family:var(--mono);color:var(--text)}
.field-missing{color:var(--accent2);font-weight:500}
.field-ok{color:var(--green)}

/* AI sidebar */
.ai-sidebar{width:280px;border-left:1px solid var(--border);display:flex;flex-direction:column;background:var(--surface);flex-shrink:0}
.ai-sidebar-header{padding:10px 12px;border-bottom:1px solid var(--border);font-size:11px;font-weight:600;background:var(--surface2);display:flex;align-items:center;gap:6px;flex-shrink:0}
.ai-msgs{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:8px}
.ai-msg-wrap{display:flex;gap:6px;align-items:flex-start}
.ai-msg-wrap.user{flex-direction:row-reverse}
.ai-av{width:20px;height:20px;border-radius:50%;font-size:8px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.ai-av.ai{background:var(--accent);color:#fff}
.ai-av.user{background:var(--surface2);border:1px solid var(--border);color:var(--muted)}
.ai-bub{font-size:11px;padding:7px 9px;border-radius:6px;line-height:1.6;max-width:210px}
.ai-bub.ai{background:var(--surface2);border:1px solid var(--border)}
.ai-bub.user{background:var(--accent);color:#fff}
.ai-input-row{padding:8px;border-top:1px solid var(--border);display:flex;gap:6px;flex-shrink:0}
.ai-input-row input{flex:1;padding:6px 8px;border:1px solid var(--border);border-radius:4px;font-size:11px;font-family:var(--font);background:var(--surface2);color:var(--text);outline:none}
.ai-input-row input:focus{border-color:var(--accent)}
.ai-send{width:28px;height:28px;border-radius:4px;border:none;background:var(--accent);color:#fff;cursor:pointer;font-size:13px;flex-shrink:0}
.ai-send:disabled{opacity:.4;cursor:default}

.generating{display:flex;align-items:center;gap:10px;padding:24px;color:var(--muted);font-size:12px}
.spin{width:14px;height:14px;border:2px solid var(--border);border-top-color:var(--accent);border-radius:50%;animation:spin .8s linear infinite;flex-shrink:0}
@keyframes spin{to{transform:rotate(360deg)}}
.typing-d{display:flex;gap:3px;align-items:center}
.typing-d span{width:4px;height:4px;border-radius:50%;background:var(--muted);animation:pulse 1.2s infinite}
.typing-d span:nth-child(2){animation-delay:.2s}
.typing-d span:nth-child(3){animation-delay:.4s}
@keyframes pulse{0%,80%,100%{opacity:.3}40%{opacity:1}}

.btn-row{display:flex;gap:8px;align-items:center}
.btn-sec{font-size:11px;padding:5px 10px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);cursor:pointer;font-family:var(--font)}
.btn-sec:hover{border-color:var(--accent);color:var(--accent)}
.btn-pri{font-size:11px;padding:5px 14px;border:none;border-radius:4px;background:var(--accent2);color:#fff;cursor:pointer;font-family:var(--font);font-weight:500}
.btn-pri:hover{background:#a83516}
.btn-pri:disabled{opacity:.4;cursor:default;background:var(--muted)}

.error-box{background:#fff0f0;border:1px solid #ffcccc;border-radius:6px;padding:12px 14px;font-size:12px;color:#8b1a1a;margin:16px}

@media(max-width:700px){.ai-sidebar{display:none}.step-sub{display:none}}
</style>
</head>
<body>
<div class="app">

  <div class="header">
    <div>
      <div class="header-title">CH. 11 AUTO-FORM GENERATOR</div>
      <div class="header-sub">Small Business Debtor · Forms 206 / 207 / MOR · Powered by Claude</div>
    </div>
    <div class="status-pill" id="status-pill">AWAITING DOCUMENTS</div>
  </div>

  <div class="steps">
    <div class="step active" id="step1"><div class="step-num">1</div><div><div class="step-label">Upload documents</div><div class="step-sub">Any format</div></div></div>
    <div class="step" id="step2"><div class="step-num">2</div><div><div class="step-label">AI extraction</div><div class="step-sub">Auto-parse all data</div></div></div>
    <div class="step" id="step3"><div class="step-num">3</div><div><div class="step-label">Review data</div><div class="step-sub">Verify & correct</div></div></div>
    <div class="step" id="step4"><div class="step-num">4</div><div><div class="step-label">Generate forms</div><div class="step-sub">206, 207, MOR</div></div></div>
  </div>

  <div class="main">

    <!-- STEP 1: Upload -->
    <div id="view-upload">
      <div class="drop-area" id="drop-area"
        onclick="document.getElementById('file-input').click()"
        ondragover="event.preventDefault();this.classList.add('dragover')"
        ondragleave="this.classList.remove('dragover')"
        ondrop="handleDrop(event)">
        <div class="drop-icon">📂</div>
        <div class="drop-title">Drop financial documents here</div>
        <div class="drop-sub">
          Balance sheets · P&amp;L statements · Bank statements · Trial balances<br>
          QuickBooks exports · AP/AR aging · Payroll records · Tax returns · Asset lists<br>
          <strong>Any format — upload everything you have</strong>
        </div>
        <div class="drop-types">
          <span class="type-tag">PDF</span><span class="type-tag">XLSX</span><span class="type-tag">XLS</span>
          <span class="type-tag">CSV</span><span class="type-tag">DOCX</span><span class="type-tag">TXT</span>
          <span class="type-tag">PNG / JPG</span><span class="type-tag">QBO</span>
        </div>
        <button class="upload-btn" onclick="event.stopPropagation();document.getElementById('file-input').click()">Browse files</button>
      </div>
      <input type="file" id="file-input" multiple
        accept=".pdf,.xlsx,.xls,.csv,.docx,.doc,.txt,.png,.jpg,.jpeg,.qbo,.qbx"
        onchange="handleFiles(this.files)">
      <div class="file-list" id="file-list" style="display:none"></div>
      <button class="process-btn" id="process-btn" style="display:none" onclick="startExtraction()">
        ✦ Extract data from documents
      </button>
    </div>

    <!-- STEP 2/3: Extraction review -->
    <div id="view-extraction">
      <div class="ex-header">
        <div class="ex-title">Extracted data — review &amp; correct before generating</div>
        <div class="btn-row">
          <button class="btn-sec" onclick="goBack()">← Back</button>
          <button class="btn-pri" id="gen-btn" onclick="generateForms()" disabled>Generate all forms →</button>
        </div>
      </div>
      <div class="ex-body" id="ex-body">
        <div class="generating"><div class="spin"></div> Reading documents and extracting data…</div>
      </div>
    </div>

    <!-- STEP 4: Forms output -->
    <div id="view-forms">
      <div class="forms-and-ai">
        <div class="forms-panel">
          <div class="forms-nav" id="forms-nav"></div>
          <div class="forms-body" id="forms-body">
            <div style="padding:20px;color:var(--muted);font-size:12px">Select a form above.</div>
          </div>
        </div>
        <div class="ai-sidebar">
          <div class="ai-sidebar-header">🤖 Form assistant</div>
          <div class="ai-msgs" id="ai-msgs">
            <div class="ai-msg-wrap">
              <div class="ai-av ai">AI</div>
              <div class="ai-bub ai">All forms generated from your documents. Ask me to adjust any section, explain a requirement, flag issues, or check for missing data.</div>
            </div>
          </div>
          <div class="ai-input-row">
            <input id="ai-input" placeholder="Ask about the forms…" onkeydown="if(event.key==='Enter')sendAI()">
            <button class="ai-send" id="ai-send-btn" onclick="sendAI()">↑</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>

<script>
let uploadedFiles = [];
let extractedData = {};
let generatedForms = {};
let activeFormTab = '';
let aiHistory = [];
let aiLoading = false;

// ── FILE HANDLING ─────────────────────────────────────────────────────────────
function handleDrop(e) {
  e.preventDefault();
  document.getElementById('drop-area').classList.remove('dragover');
  handleFiles(e.dataTransfer.files);
}
function handleFiles(files) {
  Array.from(files).forEach(f => { if (!uploadedFiles.find(x => x.name === f.name)) uploadedFiles.push(f); });
  renderFileList();
}
function removeFile(i) { uploadedFiles.splice(i, 1); renderFileList(); }
function fileIcon(n) {
  const e = n.split('.').pop().toLowerCase();
  return {pdf:'📄',xlsx:'📊',xls:'📊',csv:'📋',docx:'📝',doc:'📝',txt:'📃',png:'🖼',jpg:'🖼',jpeg:'🖼',qbo:'💼'}[e] || '📁';
}
function renderFileList() {
  const list = document.getElementById('file-list'), btn = document.getElementById('process-btn');
  if (!uploadedFiles.length) { list.style.display = 'none'; btn.style.display = 'none'; return; }
  list.style.display = 'block'; btn.style.display = 'flex';
  list.innerHTML = uploadedFiles.map((f, i) => `
    <div class="file-item">
      <span class="file-icon">${fileIcon(f.name)}</span>
      <div class="file-info">
        <div class="file-name">${f.name}</div>
        <div class="file-meta">${(f.size/1024).toFixed(1)} KB · ${f.name.split('.').pop().toUpperCase()}</div>
      </div>
      <span class="file-status">Ready</span>
      <button class="remove-file" onclick="removeFile(${i})">✕</button>
    </div>`).join('');
}

// ── EXTRACTION ─────────────────────────────────────────────────────────────────
async function startExtraction() {
  if (!uploadedFiles.length) return;
  setStep(2);
  document.getElementById('view-upload').style.display = 'none';
  document.getElementById('view-extraction').style.display = 'flex';
  document.getElementById('status-pill').textContent = 'EXTRACTING…';
  document.getElementById('gen-btn').disabled = true;

  try {
    const formData = new FormData();
    uploadedFiles.forEach(f => formData.append('files', f));

    const res = await fetch('/api/extract', { method: 'POST', body: formData });
    const json = await res.json();

    if (!res.ok || json.error) throw new Error(json.error || `HTTP ${res.status}`);

    extractedData = json.data;
    renderExtractionPanel();
    setStep(3);
    document.getElementById('status-pill').textContent = 'DATA EXTRACTED';
    document.getElementById('gen-btn').disabled = false;

  } catch (err) {
    document.getElementById('ex-body').innerHTML = `
      <div class="error-box">
        <strong>Extraction error:</strong> ${err.message}<br><br>
        Make sure the server is running (<code>npm start</code>) and your ANTHROPIC_API_KEY is set.
        <br><br><button class="btn-sec" onclick="goBack()">← Go back</button>
      </div>`;
  }
}

// ── EXTRACTION CARDS ───────────────────────────────────────────────────────────
function fmt(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = parseFloat(v);
  if (isNaN(n)) return v;
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
function renderExtractionPanel() {
  const d = extractedData;
  const body = document.getElementById('ex-body');
  body.innerHTML = '';
  const col1 = document.createElement('div'); col1.className = 'data-col';
  const col2 = document.createElement('div'); col2.className = 'data-col';

  col1.appendChild(makeCard('Company / Case Info', d.company?.name ? 'extracted' : 'pending', [
    ['Legal name', d.company?.name], ['EIN', d.company?.ein], ['State', d.company?.state],
    ['Entity type', d.company?.entityType], ['Petition date', d.company?.petitionDate],
    ['Case number', d.company?.caseNumber], ['District', d.company?.district], ['Employees', d.company?.employees]
  ]));
  col1.appendChild(makeCard('Assets (206A/B)', d.assets?.totalAssets ? 'extracted' : 'pending', [
    ['Cash & bank', fmt(d.assets?.cash)], ['Accounts receivable', fmt(d.assets?.accountsReceivable)],
    ['Inventory', fmt(d.assets?.inventory)], ['Equipment', fmt(d.assets?.equipment)],
    ['Vehicles', fmt(d.assets?.vehicles)], ['Intangibles/IP', fmt(d.assets?.intangibles)],
    ['Real property count', d.assets?.realProperty?.length || 0], ['Total assets', fmt(d.assets?.totalAssets)]
  ]));
  col1.appendChild(makeCard('SOFA — Form 207', d.sofa?.revenueCurrentYear ? 'extracted' : 'pending', [
    ['Revenue (current yr)', fmt(d.sofa?.revenueCurrentYear)], ['Revenue (prior yr)', fmt(d.sofa?.revenuePriorYear)],
    ['90-day payments', d.sofa?.payments90Days?.length || 0],
    ['Insider payments', d.sofa?.insiderPayments?.length || 0],
    ['Transfers (2yr)', d.sofa?.transfers2Years ? 'Found' : 'None noted'],
    ['Legal proceedings', d.sofa?.legalProceedings ? 'Found' : 'None noted']
  ]));

  col2.appendChild(makeCard('Secured Creditors (206D)', d.securedCreditors?.length ? 'extracted' : 'missing', [
    ['Count', d.securedCreditors?.length || 0],
    ['Total secured debt', fmt(d.securedCreditors?.reduce((s, c) => s + (c.amount || 0), 0))]
  ]));
  col2.appendChild(makeCard('Unsecured Claims (206E/F)', 'extracted', [
    ['Wages / priority', fmt(d.priorityClaims?.wages)], ['Federal taxes', fmt(d.priorityClaims?.federalTax)],
    ['State taxes', fmt(d.priorityClaims?.stateTax)],
    ['Non-priority creditors', d.unsecuredCreditors?.length || 0],
    ['Non-priority total', fmt(d.unsecuredCreditors?.reduce((s, c) => s + (c.amount || 0), 0))]
  ]));
  col2.appendChild(makeCard('Contracts & Leases (206G)', d.contracts?.length ? 'extracted' : 'pending', [
    ['Count', d.contracts?.length || 0],
    ['Monthly obligations', fmt(d.contracts?.reduce((s, c) => s + (c.monthlyObligation || 0), 0))]
  ]));
  col2.appendChild(makeCard('Monthly Operating Report', d.mor?.totalReceipts !== undefined ? 'extracted' : 'pending', [
    ['Reporting month', d.mor?.reportingMonth], ['Opening balance', fmt(d.mor?.openingBalance)],
    ['Total receipts', fmt(d.mor?.totalReceipts)], ['Disbursements', fmt(d.mor?.totalDisbursements)],
    ['Closing balance', fmt(d.mor?.closingBalance)]
  ]));

  if (d.missingData?.length) {
    col2.appendChild(makeCard('⚠ Missing / Needs Review', 'missing', d.missingData.map(m => [m, null])));
  }
  if (d.sourceNotes) {
    col2.appendChild(makeCard('Source notes', 'extracted', [[d.sourceNotes, null]]));
  }
  body.appendChild(col1); body.appendChild(col2);
}

function makeCard(title, status, rows) {
  const card = document.createElement('div'); card.className = 'data-card';
  const bc = { extracted: 'badge-extracted', pending: 'badge-pending', missing: 'badge-missing' }[status] || 'badge-pending';
  const bl = { extracted: 'Extracted', pending: 'Partial', missing: 'Missing' }[status] || status;
  card.innerHTML = `
    <div class="dc-header"><div class="dc-title">${title}</div><div class="dc-badge ${bc}">${bl}</div></div>
    <div class="dc-body">
      ${rows.map(([l, v]) => `<div class="dc-row"><span class="dc-label">${l}</span><span class="dc-value ${!v && v !== 0 ? 'missing' : ''}">${v !== null && v !== undefined && v !== '' ? v : '[not found]'}</span></div>`).join('')}
    </div>`;
  return card;
}

// ── FORM GENERATION ────────────────────────────────────────────────────────────
const formDefs = [
  { id: '206sum', label: '206 Summary', title: 'Form 206Sum — Summary of Assets & Liabilities' },
  { id: '206ab',  label: '206A/B',      title: 'Form 206A/B — Schedule of Assets' },
  { id: '206d',   label: '206D',        title: 'Form 206D — Secured Creditors' },
  { id: '206ef',  label: '206E/F',      title: 'Form 206E/F — Unsecured Creditors' },
  { id: '206g',   label: '206G',        title: 'Form 206G — Executory Contracts & Leases' },
  { id: '207',    label: '207 SOFA',    title: 'Form 207 — Statement of Financial Affairs' },
  { id: 'mor',    label: 'MOR',         title: 'Monthly Operating Report' },
];

async function generateForms() {
  setStep(4);
  document.getElementById('view-extraction').style.display = 'none';
  document.getElementById('view-forms').style.display = 'block';
  document.getElementById('status-pill').textContent = 'GENERATING FORMS…';

  const nav = document.getElementById('forms-nav');
  nav.innerHTML = formDefs.map(f => `<button class="form-tab" id="ftab-${f.id}" onclick="showFormTab('${f.id}')">${f.label}</button>`).join('');
  document.getElementById('forms-body').innerHTML = '<div class="generating"><div class="spin"></div> Generating all 7 form drafts — takes about 30–45 seconds…</div>';

  await Promise.all(formDefs.map(f => generateOneForm(f)));

  document.getElementById('status-pill').textContent = 'FORMS READY';
  showFormTab('206sum');
  aiHistory = [
    { role: 'user', content: `Chapter 11 forms generated from uploaded documents. Extracted data: ${JSON.stringify(extractedData)}` },
    { role: 'assistant', content: 'Ready. I have all extracted data and generated forms. How can I help?' }
  ];
}

async function generateOneForm(fd) {
  try {
    const res = await fetch('/api/generate-form', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ formId: fd.id, extractedData })
    });
    const json = await res.json();
    if (!res.ok || json.error) throw new Error(json.error);
    generatedForms[fd.id] = { title: fd.title, content: json.content };
    const tab = document.getElementById('ftab-' + fd.id);
    if (tab) tab.classList.add('ready');
  } catch (e) {
    generatedForms[fd.id] = { title: fd.title, content: `Error: ${e.message}` };
  }
}

function showFormTab(id) {
  document.querySelectorAll('.form-tab').forEach(t => t.classList.remove('active'));
  const tab = document.getElementById('ftab-' + id);
  if (tab) { tab.classList.add('active'); tab.classList.remove('ready'); }
  activeFormTab = id;
  const form = generatedForms[id];
  const body = document.getElementById('forms-body');
  if (!form) { body.innerHTML = '<div class="generating"><div class="spin"></div> Still generating…</div>'; return; }

  const esc = form.content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const hl = esc
    .replace(/\[DATA NEEDED[^\]]*\]/g, s => `<span class="field-missing">${s}</span>`)
    .replace(/\$[\d,]+/g, s => `<span class="field-ok">${s}</span>`);

  body.innerHTML = `<div class="form-output">
    <div class="fo-header">
      <div class="fo-title">${form.title}</div>
      <div class="fo-actions">
        <button class="fo-btn" onclick="copyForm('${id}')">📋 Copy text</button>
        <button class="fo-btn" onclick="regenForm('${id}')">↺ Regenerate</button>
      </div>
    </div>
    <div class="fo-content">${hl}</div>
  </div>`;
}

function copyForm(id) { navigator.clipboard?.writeText(generatedForms[id]?.content || ''); }

async function regenForm(id) {
  const fd = formDefs.find(f => f.id === id);
  if (!fd) return;
  generatedForms[id] = { title: fd.title, content: 'Regenerating…' };
  showFormTab(id);
  await generateOneForm(fd);
  showFormTab(id);
}

// ── AI CHAT ───────────────────────────────────────────────────────────────────
async function sendAI() {
  if (aiLoading) return;
  const inp = document.getElementById('ai-input');
  const msg = inp.value.trim(); if (!msg) return;
  inp.value = '';
  addAIMsg('user', msg);
  aiHistory.push({ role: 'user', content: msg });
  aiLoading = true; document.getElementById('ai-send-btn').disabled = true;
  const typing = addAIMsg('ai', '<div class="typing-d"><span></span><span></span><span></span></div>', true);

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: aiHistory.slice(-12), extractedData, activeForm: activeFormTab })
    });
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    aiHistory.push({ role: 'assistant', content: json.content });
    typing.remove();
    addAIMsg('ai', json.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'));
  } catch (e) {
    typing.remove();
    addAIMsg('ai', `Error: ${e.message}`);
  }
  aiLoading = false; document.getElementById('ai-send-btn').disabled = false;
}

function addAIMsg(role, html) {
  const msgs = document.getElementById('ai-msgs');
  const wrap = document.createElement('div'); wrap.className = 'ai-msg-wrap' + (role === 'user' ? ' user' : '');
  const av = document.createElement('div'); av.className = 'ai-av ' + role; av.textContent = role === 'user' ? 'You' : 'AI';
  const bub = document.createElement('div'); bub.className = 'ai-bub ' + role; bub.innerHTML = html;
  wrap.appendChild(av); wrap.appendChild(bub); msgs.appendChild(wrap); msgs.scrollTop = 99999;
  return wrap;
}

// ── UTILS ─────────────────────────────────────────────────────────────────────
function setStep(n) {
  for (let i = 1; i <= 4; i++) {
    const s = document.getElementById('step' + i);
    s.classList.remove('active', 'done');
    if (i < n) s.classList.add('done'); else if (i === n) s.classList.add('active');
  }
}
function goBack() {
  document.getElementById('view-extraction').style.display = 'none';
  document.getElementById('view-upload').style.display = 'flex';
  setStep(1);
  document.getElementById('status-pill').textContent = 'AWAITING DOCUMENTS';
}

// Verify server on load
fetch('/api/health').then(r => r.json()).then(d => {
  if (!d.apiKey) {
    document.getElementById('status-pill').textContent = '⚠ NO API KEY';
    document.getElementById('status-pill').style.background = 'rgba(200,65,26,0.4)';
  }
}).catch(() => {});
</script>
</body>
</html>
