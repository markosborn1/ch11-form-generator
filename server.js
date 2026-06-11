const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;
const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);

const upload = multer({ dest: UPLOADS_DIR, limits: { fileSize: 20 * 1024 * 1024 } });

app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

async function readFileContent(file) {
  const ext = path.extname(file.originalname).toLowerCase().replace('.', '');
  const filePath = file.path;
  try {
    if (['png','jpg','jpeg','gif','webp'].includes(ext)) {
      const data = fs.readFileSync(filePath).toString('base64');
      const mediaType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
      return { type: 'image', name: file.originalname, mediaType, data };
    }
    if (ext === 'pdf') {
      const data = fs.readFileSync(filePath).toString('base64');
      return { type: 'pdf', name: file.originalname, data };
    }
    if (['xlsx','xls'].includes(ext)) {
      const XLSX = require('xlsx');
      const wb = XLSX.readFile(filePath);
      const sheets = wb.SheetNames.map(name => `SHEET: ${name}\n${XLSX.utils.sheet_to_csv(wb.Sheets[name])}`).join('\n\n');
      return { type: 'text', name: file.originalname, text: sheets };
    }
    if (['doc','docx'].includes(ext)) {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ path: filePath });
      return { type: 'text', name: file.originalname, text: result.value };
    }
    const text = fs.readFileSync(filePath, 'utf8');
    return { type: 'text', name: file.originalname, text };
  } catch (err) {
    return { type: 'text', name: file.originalname, text: `[Could not parse ${file.originalname}: ${err.message}]` };
  }
}

function cleanupFiles(files) { files.forEach(f => { try { fs.unlinkSync(f.path); } catch (_) {} }); }

app.post('/api/extract', upload.array('files', 20), async (req, res) => {
  if (!req.files || !req.files.length) return res.status(400).json({ error: 'No files uploaded' });
  try {
    const fileContents = await Promise.all(req.files.map(readFileContent));
    cleanupFiles(req.files);
    const userContent = [];
    for (const fc of fileContents) {
      if (fc.type === 'image') userContent.push({ type: 'image', source: { type: 'base64', media_type: fc.mediaType, data: fc.data } });
      else if (fc.type === 'pdf') userContent.push({ type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: fc.data } });
      else userContent.push({ type: 'text', text: `FILE: ${fc.name}\n\n${fc.text}` });
    }
    userContent.push({ type: 'text', text: `Analyze ALL uploaded financial documents and extract every field needed for Chapter 11 bankruptcy Official Forms 206 series, Form 207 SOFA, and Monthly Operating Reports for a SMALL BUSINESS DEBTOR. Return ONLY valid JSON (no markdown, no explanation):\n{"company":{"name":"","ein":"","state":"","entityType":"","address":"","businessType":"","petitionDate":"","caseNumber":"","district":"","fiscalYearEnd":"","employees":""},"assets":{"realProperty":[{"description":"","address":"","value":0,"interestType":""}],"cash":0,"accountsReceivable":0,"inventory":0,"equipment":0,"vehicles":0,"intangibles":0,"otherAssets":[{"description":"","value":0}],"totalAssets":0},"securedCreditors":[{"name":"","address":"","collateral":"","amount":0,"lienType":"","contingent":false,"unliquidated":false,"disputed":false}],"priorityClaims":{"wages":0,"federalTax":0,"stateTax":0,"otherPriority":0},"unsecuredCreditors":[{"name":"","address":"","basisOfClaim":"","amount":0,"contingent":false,"disputed":false}],"contracts":[{"counterparty":"","address":"","description":"","type":"","monthlyObligation":0,"expirationDate":""}],"sofa":{"revenueCurrentYear":0,"revenuePriorYear":0,"payments90Days":[{"payee":"","dates":"","amount":0,"purpose":""}],"insiderPayments":[{"name":"","title":"","amount":0,"period":""}],"transfers2Years":"","legalProceedings":"","priorAddresses":[],"environmentalMatters":""},"mor":{"reportingMonth":"","reportNumber":1,"openingBalance":0,"totalReceipts":0,"totalDisbursements":0,"closingBalance":0,"payrollTaxesCurrent":null,"salesTaxCurrent":null,"insuranceCurrent":null,"workersCompCurrent":null,"ustDisbursements":0,"ustFeePaid":0},"missingData":["critical missing fields"],"sourceNotes":"which doc provided which data"}` });
    const response = await anthropic.messages.create({
      model: 'claude-opus-4-5', max_tokens: 4000,
      system: 'Financial data extraction specialist. Return ONLY valid JSON, no markdown, no explanation.',
      messages: [{ role: 'user', content: userContent }]
    });
    let raw = response.content.find(b => b.type === 'text')?.text || '{}';
    raw = raw.replace(/```json|```/g, '').trim();
    res.json({ success: true, data: JSON.parse(raw) });
  } catch (err) {
    cleanupFiles(req.files || []);
    res.status(500).json({ error: err.message });
  }
});

const FORM_206AB_TEMPLATE = `Fill in every blank in this Official Form 206A/B using the extracted data provided. Replace every ___ and $______ placeholder with the actual value. Check [X] for Yes/No boxes based on the data. Use [DATA NEEDED] only where information is genuinely absent from the documents.

OFFICIAL FORM 206A/B
SCHEDULE A/B: ASSETS — REAL AND PERSONAL PROPERTY

Debtor: _______________________________________________
United States Bankruptcy Court: _________________________ District of _______
Case number: _______________________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 1: CASH AND CASH EQUIVALENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Does the debtor have any cash or cash equivalents?
   [ ] No.  [ ] Yes.

2. Cash on hand                                              $_______________
3. Checking, savings, money market, or brokerage accounts
   Institution Name              Type         Last 4 digits       Amount
   3.1 ____________________    __________    ____ ____ ____ ____  $_______________
   3.2 ____________________    __________    ____ ____ ____ ____  $_______________
4. Other cash equivalents
   4.1 ____________________________________________             $_______________
   4.2 ____________________________________________             $_______________
5. TOTAL OF PART 1 (Lines 2-4)  [copy to line 80]            $_______________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 2: DEPOSITS AND PREPAYMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. Does the debtor have any deposits or prepayments?  [ ] No.  [ ] Yes.

7. Deposits (security, utility)
   7.1 ____________________________________________             $_______________
   7.2 ____________________________________________             $_______________
8. Prepayments (leases, insurance, taxes, rent)
   8.1 ____________________________________________             $_______________
   8.2 ____________________________________________             $_______________
9. TOTAL OF PART 2 (Lines 7-8)  [copy to line 81]            $_______________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 3: ACCOUNTS RECEIVABLE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10. Does the debtor have any accounts receivable?  [ ] No.  [ ] Yes.

11a. 90 days old or less:  Face amt $____________ minus doubtful $____________ = $_______________
11b. Over 90 days old:     Face amt $____________ minus doubtful $____________ = $_______________
12. TOTAL OF PART 3 (11a + 11b)  [copy to line 82]           $_______________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 4: INVESTMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
13. Does the debtor own any investments?  [ ] No.  [ ] Yes.

14. Mutual funds / publicly traded stocks
    14.1 _______________________ Valuation: ___________ $_______________
    14.2 _______________________ Valuation: ___________ $_______________
15. Non-publicly traded stock / business interests
    15.1 _______________________  _______%             $_______________
    15.2 _______________________  _______%             $_______________
16. Bonds and other instruments
    16.1 _______________________                        $_______________
17. TOTAL OF PART 4 (Lines 14-16)  [copy to line 83]         $_______________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 5: INVENTORY (excluding agriculture)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
18. Does the debtor own any inventory?  [ ] No.  [ ] Yes.

    Description         Last inventory date  Net book value  Valuation method  Current value
19. Raw materials       ______________       $____________   ______________    $_______________
20. Work in progress    ______________       $____________   ______________    $_______________
21. Finished goods      ______________       $____________   ______________    $_______________
22. Other inventory     ______________       $____________   ______________    $_______________
23. TOTAL OF PART 5 (Lines 19-22)  [copy to line 84]         $_______________
24. Perishable?                              [ ] No  [ ] Yes
25. Purchased within 20 days before filing?  [ ] No  [ ] Yes
26. Appraised within last year?              [ ] No  [ ] Yes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 6: FARMING AND FISHING ASSETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
27. Does the debtor own or lease farming/fishing assets?  [ ] No. Go to Part 7.  [ ] Yes.
33. TOTAL OF PART 6  [copy to line 85]                        $_______________

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 7: OFFICE FURNITURE, FIXTURES, EQUIPMENT, AND COLLECTIBLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
38. Does the debtor own office furniture, fixtures, equipment, or collectibles?  [ ] No.  [ ] Yes.

    Description                  Net book value  Valuation method  Current value
39. Office furniture  ________   $____________   ______________    $_______________
40. Office fixtures   ________   $____________   ______________    $_______________
41. Office equipment  ________   $____________   ______________    $_______________
42. Collectibles
    42.1 ________________        $____________   ______________    $_______________
    42.2 ________________        $____________   ______________    $_______________
    42.3 ________________        $____________   ______________    $_______________
43. TOTAL OF PART 7 (Lines 39-42)  [copy to line 86]          $_______________
44. Depreciation schedule available?  [ ] No  [ ] Yes
45. Appraised within last year?       [ ] No  [ ] Yes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 8: MACHINERY, EQUIPMENT, AND VEHICLES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
46. Does the debtor own or lease machinery, equipment, or vehicles?  [ ] No.  [ ] Yes.

    Description (year, make, model, VIN)     Net book value  Valuation method  Current value
47. Automobiles/vans/trucks/motorcycles
    47.1 ______________________              $____________   ______________    $_______________
    47.2 ______________________              $____________   ______________    $_______________
    47.3 ______________________              $____________   ______________    $_______________
    47.4 ______________________              $____________   ______________    $_______________
48. Watercraft/trailers/motors
    48.1 ______________________              $____________   ______________    $_______________
49. Aircraft
    49.1 ______________________              $____________   ______________    $_______________
50. Other machinery/equipment
    ________________________                 $____________   ______________    $_______________
51. TOTAL OF PART 8 (Lines 47-50)  [copy to line 87]          $_______________
52. Depreciation schedule available?  [ ] No  [ ] Yes
53. Appraised within last year?       [ ] No  [ ] Yes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 9: REAL PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
54. Does the debtor own or lease any real property?  [ ] No.  [ ] Yes.

55. Buildings, improved real estate, or land
    Description & address        Nature of interest  Net book value  Valuation method  Current value
    55.1 __________________      ________________   $____________   ______________    $_______________
    55.2 __________________      ________________   $____________   ______________    $_______________
    55.3 __________________      ________________   $____________   ______________    $_______________
56. TOTAL OF PART 9  [copy to line 88]                                                $_______________
57. Depreciation schedule available?  [ ] No  [ ] Yes
58. Appraised within last year?       [ ] No  [ ] Yes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 10: INTANGIBLES AND INTELLECTUAL PROPERTY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
59. Does the debtor have interests in intangibles or IP?  [ ] No.  [ ] Yes.

    Description                  Net book value  Valuation method  Current value
60. Patents/copyrights/trademarks $____________   ______________    $_______________
61. Domain names/websites         $____________   ______________    $_______________
62. Licenses/franchises/royalties $____________   ______________    $_______________
63. Customer/mailing lists        $____________   ______________    $_______________
64. Other intangibles             $____________   ______________    $_______________
65. Goodwill                      $____________   ______________    $_______________
66. TOTAL OF PART 10 (Lines 60-65)  [copy to line 89]         $_______________
67. Personally identifiable customer info?  [ ] No  [ ] Yes
68. Amortization schedule available?        [ ] No  [ ] Yes
69. Appraised within last year?             [ ] No  [ ] Yes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 11: ALL OTHER ASSETS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
70. Does the debtor own other assets not yet reported?  [ ] No.  [ ] Yes.

71. Notes receivable: ____________________ Face $____________ minus uncollectible $____________ = $_______________
72. Tax refunds/NOLs
    ____________________ Tax year _______ $_______________
    ____________________ Tax year _______ $_______________
73. Insurance policies/annuities     ____________________     $_______________
74. Causes of action                 ____________________     $_______________
    Nature: ____________________  Amount requested: $_______________
75. Other contingent claims          ____________________     $_______________
76. Trusts/equitable interests       ____________________     $_______________
77. Other property                   ____________________     $_______________
78. TOTAL OF PART 11 (Lines 71-77)  [copy to line 90]         $_______________
79. Appraised within last year?  [ ] No  [ ] Yes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PART 12: SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Type of property                                   Personal property    Real property
80. Cash & cash equivalents (line 5)               $_______________
81. Deposits & prepayments (line 9)                $_______________
82. Accounts receivable (line 12)                  $_______________
83. Investments (line 17)                          $_______________
84. Inventory (line 23)                            $_______________
85. Farming/fishing assets (line 33)               $_______________
86. Office furniture/equipment (line 43)           $_______________
87. Machinery/equipment/vehicles (line 51)         $_______________
88. Real property (line 56)                                             $_______________
89. Intangibles/IP (line 66)                       $_______________
90. All other assets (line 78)                   + $_______________
                                                  ─────────────────    ─────────────────
91. TOTALS                                    91a. $_______________  + 91b. $_______________

92. TOTAL OF ALL PROPERTY ON SCHEDULE A/B (91a + 91b)              $_______________

─────────────────────────────────────────────────────────────
DRAFT ONLY — REQUIRES ATTORNEY REVIEW AND APPROVAL BEFORE FILING
─────────────────────────────────────────────────────────────`;

app.post('/api/generate-form', async (req, res) => {
  const { formId, extractedData } = req.body;
  if (!formId || !extractedData) return res.status(400).json({ error: 'formId and extractedData required' });

  const prompts = {
    '206sum': 'Generate Official Form 206Sum (Summary of Assets and Liabilities). Show total real property, total personal property, total assets, then liabilities: secured, priority unsecured, non-priority unsecured, total liabilities. Use exact dollar amounts. End with: DRAFT ONLY — REQUIRES ATTORNEY REVIEW BEFORE FILING',
    '206ab': FORM_206AB_TEMPLATE,
    '206d': 'Generate Official Form 206D (Schedule D: Secured Creditors) in official form format. For each creditor include: creditor name and mailing address, account number, date claim incurred, collateral description, contingent/unliquidated/disputed checkboxes, claim amount, collateral value. Include column totals. End with: DRAFT ONLY — REQUIRES ATTORNEY REVIEW BEFORE FILING',
    '206ef': 'Generate Official Form 206E/F (Schedule E/F: Unsecured Claims) in official form format. Part 1: priority unsecured (wages, taxes) with line numbers, amounts and priority basis. Part 2: non-priority unsecured creditors with line numbers. Include running totals. End with: DRAFT ONLY — REQUIRES ATTORNEY REVIEW BEFORE FILING',
    '206g': 'Generate Official Form 206G (Schedule G: Executory Contracts and Unexpired Leases) in official form format. For each: counterparty name and address, contract description, expiration date, nature of debtor interest. End with: DRAFT ONLY — REQUIRES ATTORNEY REVIEW BEFORE FILING',
    '207': 'Generate Official Form 207 (Statement of Financial Affairs) in official form format with all part and line numbers. Part 1 income (2 years), Part 2 payments to creditors (90 days, $7,575 threshold), Part 3 insider payments (1 year), Part 6 transfers (2 years), Part 11 legal actions. Use exact figures and note all lookback periods. End with: DRAFT ONLY — REQUIRES ATTORNEY REVIEW BEFORE FILING',
    'mor': 'Generate Monthly Operating Report in US Trustee format with all section headers. MOR-1 cash receipts/disbursements with line items, MOR-2 bank account summary, MOR-5 post-petition taxes and insurance status table, MOR-6 UST quarterly fee calculation. Note 20-day filing deadline. End with: DRAFT ONLY — REQUIRES ATTORNEY REVIEW BEFORE FILING'
  };

  try {
    const response = await anthropic.messages.create({
      model: 'claude-opus-4-5', max_tokens: 2000,
      system: `You are a Chapter 11 bankruptcy paralegal. Fill in the official form template provided using the extracted data below. Replace every blank/placeholder with the actual value from the data. Mark missing required fields as [DATA NEEDED — field: X]. Preserve all line numbers, section headers, and structure exactly as given in the template.\n\nExtracted data:\n${JSON.stringify(extractedData, null, 2)}`,
      messages: [{ role: 'user', content: prompts[formId] || `Generate form: ${formId}` }]
    });
    res.json({ success: true, formId, content: response.content.find(b => b.type === 'text')?.text || '[Generation failed]' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/chat', async (req, res) => {
  const { messages, extractedData, activeForm } = req.body;
  if (!messages) return res.status(400).json({ error: 'messages required' });
  try {
    const response = await anthropic.messages.create({
      model: 'claude-opus-4-5', max_tokens: 600,
      system: `Chapter 11 bankruptcy forms expert. Currently viewing: ${activeForm || 'overview'}. Extracted data: ${JSON.stringify(extractedData || {})}. Be concise and specific.`,
      messages: messages.slice(-12)
    });
    res.json({ success: true, content: response.content.find(b => b.type === 'text')?.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok', apiKey: !!process.env.ANTHROPIC_API_KEY }));

app.listen(PORT, () => console.log(`\n  CH11 Form Generator → http://localhost:${PORT}\n  API key: ${process.env.ANTHROPIC_API_KEY ? '✓' : '✗ NOT SET'}\n`));
