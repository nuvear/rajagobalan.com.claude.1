// Tool pages: Framework, Reference Guide, Atlas (formerly Command Center), AI Leadership Diary.
// Content taken from the live pages on www.rajagobalan.com (15 Dec 2026).
module.exports = function ({ page, phead, esc, write, LIVE, bullets }) {
  const b = '../';
  const crumbs = name => [['index.html', 'Home'], ['insights.html', 'Insights'], [null, name]];
  const json = v => JSON.stringify(v).replace(/</g, '\\u003c');

  // ---------- Framework ----------
  const pillars = [
    ['Business Strategy', 'AI is the next operating model of the enterprise.', 'Move from disconnected use cases to a portfolio of business capabilities.',
      ['Define AI vision aligned to business outcomes', 'Identify revenue and efficiency opportunities', 'Build board-level AI narrative and investment case', 'Map competitive landscape and benchmarks', 'Establish AI Transformation Office', 'Develop portfolio strategy across four AI categories', 'Apply the AI Value Matrix for prioritization']],
    ['Data Platform', 'Converting enterprise data into intelligence.', 'AI-ready data needs accessibility, quality, governance and recency.',
      ['Centralize enterprise data assets', 'Build data lake or warehouse architecture', 'Establish data quality standards', 'Define data access policies and APIs', 'Implement real-time pipelines', 'Transition data platform into AI platform']],
    ['AI Technology Stack', 'Six modular layers form the AI factory.', 'Compute, data, models, orchestration, agents and apps must be designed as one stack.',
      ['Plan compute and inference infrastructure', 'Connect warehouse, lakehouse, feature store and vector store', 'Route work across frontier, small and deterministic systems', 'Implement orchestration and tool control', 'Separate creative agents from controller agents', 'Expose outcomes through workflow applications']],
    ['Operating Model', 'How AI work gets done at enterprise scale.', 'The durable pattern is hub-and-spoke: central platform, federated business ownership.',
      ['Choose centralized, federated or AI factory model', 'Define AI center of excellence responsibilities', 'Create AI product management roles', 'Build reusable capability libraries', 'Implement MLOps lifecycle ownership', 'Clarify business accountability for outcomes']],
    ['Governance', 'Without governance, AI at scale creates risk instead of value.', 'R.A.I.S.E. governs robustness, accountability, interpretability, security and ethics.',
      ['Establish Office of AI Governance under executive ownership', 'Implement R.A.I.S.E. policy model', 'Map EU AI Act and market-specific obligations', 'Run bias audits and red-team exercises', 'Monitor drift, incidents and exceptions', 'Protect privacy, security and brand integrity']],
    ['Value Realization', 'If AI value cannot be measured, AI investment cannot scale.', 'Track cost savings, revenue uplift and risk avoidance as separate value buckets.',
      ['Define savings, revenue and risk value cases', 'Track unit economics per interaction', 'Measure revenue uplift and basket expansion', 'Quantify risk avoidance and resilience', 'Build board-level AI P&L view', 'Create value review cadence']],
  ];
  const stages = [['AI Curiosity', 'Small pilots with no strategy.'], ['AI Experimentation', 'POCs and limited ROI.'], ['AI Scaling', 'Platforms, data foundations and dedicated AI teams.'], ['AI-Driven', 'AI embedded in operations, copilots and automated decisions.'], ['AI-Native', 'Autonomous agents and AI-native business processes.']];
  const stepsHtml = (on = -1) => `<ol class="steps">${stages.map((s, i) => `<li style="--n:${i + 1}"${i === on ? ' class="on"' : ''}><b>Stage ${i + 1}</b><strong>${s[0]}</strong><span>${s[1]}</span></li>`).join('')}</ol>`;
  const curriculum = ['Foundations of Enterprise AI', 'AI vs Analytics vs Automation', 'AI Strategy', 'Data Foundations', 'AI Technology Stack', 'GenAI and Agents', 'Operating Model', 'Responsible AI', 'Execution and Adoption', 'Industry AI', 'AI Economics', 'AI Leadership and Legacy'];
  const matrix = `<div class="matrix" role="img" aria-label="AI value and complexity matrix">
  <div class="ax ay">Value</div>
  <div class="q hot"><b>Strategic big bets</b><span>High value, high complexity. Strategic investment, for example a GenAI shopping agent.</span></div>
  <div class="q hot"><b>Quick wins</b><span>High value, low complexity. Implement immediately, for example AI email marketing.</span></div>
  <div class="ax ay"></div>
  <div class="q dead"><b>The graveyard</b><span>Low value, high complexity. Kill it, for example a proprietary LLM built from scratch.</span></div>
  <div class="q"><b>Tactical wins</b><span>Low value, low complexity. Automate, for example an FAQ bot.</span></div>
  <div></div><div class="ax">Higher complexity</div><div class="ax">Lower complexity</div>
</div>`;
  const tiers = `<div class="tiers">
  <div><b>Level 1 · Tactical</b><strong>Throttle</strong>More than 20% abnormal discount sessions: fall back to standard promotions.</div>
  <div><b>Level 2 · Strategic</b><strong>Read-only</strong>Margin erosion above 5% of daily gross profit: switch to read-only search.</div>
  <div><b>Level 3 · Existential</b><strong>Kill switch</strong>A $0.00 price, a PII leak or a safety failure: disconnect the API.</div>
</div>`;

  write('tools/framework.html', page(b, 'insights.html', { title: 'Atlas Framework · Enterprise AI Transformation · Rajkumar Rajagobalan', desc: 'An interactive framework to assess, align and accelerate enterprise AI transformation across six pillars.', canon: '/frameworks/enterprise-ai-transformation' },
    phead(b, crumbs('Atlas Framework'), 'Atlas Framework', { sub: 'The enterprise AI transformation framework behind Atlas. Track readiness across six pillars, see where you sit on the maturity curve, and use the playbook to move from pilots to an AI-native operating model.', meta: ['Version 8.0', 'Reviewed 18 Jun 2026', 'Runs in the Atlas app'], fig: ['6 pillars', 'from business strategy to value realization, 37 checkpoints'] }) + `
<section>
  <div class="wrap">
    <div class="head"><h2>Readiness tracker</h2><p>Tick what your organisation already has in place. Your progress stays in this browser only.</p></div>
    <div class="prog"><span id="pct">0% complete</span><div class="bar"><i id="barfill" style="width:0"></i></div><button class="btn s" id="reset" type="button" style="background:none;cursor:pointer;min-height:40px;font:600 14px Inter,sans-serif">Reset</button></div>
    <div class="tool">
      <div class="pill-list" role="tablist" aria-label="Pillars" id="plist"></div>
      <div class="pane" role="tabpanel" id="ppane" aria-live="polite"></div>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Maturity model</h2><p>Five stages, from small pilots with no strategy to AI-native business processes.</p></div>
    ${stepsHtml()}
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>Playbook</h2><p>Three executive views: where to invest, in what order, and what will stop you.</p></div>
    <div class="edu">
      <div><h3 style="margin-bottom:14px">Value matrix</h3>${matrix}</div>
      <div>
        <h3 style="margin-bottom:14px">Roadmap, 0–48 months</h3>
        <ol class="tl" style="border-top:0">
          <li style="grid-template-columns:110px minmax(0,1fr);padding:16px 0"><span class="yr">0–6 months</span><div><h3>Foundation</h3><p>Controller and shield, pricing API, data platform, AI governance office.</p></div></li>
          <li style="grid-template-columns:110px minmax(0,1fr);padding:16px 0"><span class="yr">6–12 months</span><div><h3>Acceleration</h3><p>Agent A/B tests, triage, scaling across business units, bias guardrails.</p></div></li>
          <li style="grid-template-columns:110px minmax(0,1fr);padding:16px 0"><span class="yr">12–48 months</span><div><h3>Scale</h3><p>Federated AI across the organisation, AI products as new revenue.</p></div></li>
        </ol>
        <h3 style="margin:24px 0 10px">Risk factors</h3>
        <ul class="pillars"><li>Executive ownership gaps</li><li>Poor data quality</li><li>Fragmented pilots</li><li>Talent gaps</li><li>Weak governance</li></ul>
      </div>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Circuit breakers</h2><p>Hard-coded, deterministic limits that stop an AI system before it damages margin, brand or safety.</p></div>
    ${tiers}
    <div class="grid3" style="margin-top:28px">
      <article class="card"><span class="tag">Agent architecture</span><h3>Agents managing agents</h3><p>A creative Merchant agent talks to the customer. A Controller agent silently audits its output. A deterministic Logic Gate checks every price against live systems.</p></article>
      <article class="card"><span class="tag">Model routing</span><h3>Match compute to the task</h3><p>Small talk goes to small, fast models. High-empathy or high-reasoning work goes to frontier models. Stock, price, identity and policy checks go to deterministic APIs, never to an LLM guess.</p></article>
      <article class="card"><span class="tag">Enterprise scenario</span><h3>100 pilots, no P&amp;L movement</h3><p>Rationalise into scalers, lab experiments, quick wins and distractions. Fund the scalers, stop the distractions.</p></article>
    </div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>12-week curriculum</h2><p>The pillars mapped into an executive learning and implementation sequence. For personal reflection alongside it, see the <a href="diary.html" style="color:var(--red)">AI Leadership Diary</a>.</p></div>
    <ol class="weeks">${curriculum.map((c, i) => `<li><b>Week ${i + 1}</b><strong>${c}</strong></li>`).join('')}</ol>
    <p style="margin-top:28px"><a class="btn p" href="reference-guide.html">Read the companion Reference Guide</a></p>
  </div>
</section>`,
    `<script>
{
  const P = ${json(pillars)};
  const KEY = 'rr-framework-v8';
  let done = {}; try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  let cur = 0;
  const list = document.getElementById('plist'), pane = document.getElementById('ppane');
  const total = P.reduce((n, p) => n + p[3].length, 0);
  const count = i => P[i][3].filter((_, j) => done[i + '.' + j]).length;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {} }
  function render() {
    list.innerHTML = P.map((p, i) => '<button role="tab" id="pt' + i + '" aria-selected="' + (i === cur) + '" data-i="' + i + '"><b>' + p[0] + '<span>' + count(i) + '/' + p[3].length + '</span></b>' + p[1] + '</button>').join('');
    const p = P[cur];
    pane.innerHTML = '<h3>' + p[0] + '</h3><p>' + p[2] + '</p><ul class="checks">' + p[3].map((c, j) => '<li><label><input type="checkbox" data-k="' + cur + '.' + j + '"' + (done[cur + '.' + j] ? ' checked' : '') + '><span>' + c + '</span></label></li>').join('') + '</ul>';
    const n = Object.values(done).filter(Boolean).length, pc = Math.round(n / total * 100);
    document.getElementById('pct').textContent = pc + '% complete';
    document.getElementById('barfill').style.width = pc + '%';
  }
  list.addEventListener('click', e => { const t = e.target.closest('button'); if (t) { cur = +t.dataset.i; render(); document.getElementById('pt' + cur).focus(); } });
  list.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); cur = (cur + (e.key === 'ArrowDown' ? 1 : P.length - 1)) % P.length; render(); document.getElementById('pt' + cur).focus(); } });
  pane.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { done[k] = e.target.checked; save(); render(); } });
  document.getElementById('reset').addEventListener('click', () => { done = {}; save(); render(); });
  render();
}
</script>`));

  // ---------- Reference Guide ----------
  const parts = [
    ['I', 'The strategic foundation', `<p>Enterprise AI transformation is not a technology programme. It is a business transformation, enabled by AI, that changes how companies operate, decide, create products and compete.</p><div class="quote">"AI is not an IT investment. AI is the next operating model of the enterprise."</div><p>Three forces are reshaping industries: the data explosion, the AI capability breakthrough, and productivity transformation. Historically, 10% revenue growth required 10% headcount growth. AI makes growth non-linear: this is the decoupling.</p>`],
    ['II', 'The six pillars', `<p>Business strategy sits on top. Data platform, AI technology stack and operating model form the middle. Governance and trust, then value realization, hold it together.</p>${matrix}<h3>Four pillars of AI-ready data</h3><ul class="pillars"><li>Accessibility</li><li>Quality</li><li>Governance</li><li>Recency</li></ul><h3>Six-layer stack</h3><p>Compute (engine), data (fuel), models (brain), orchestration (nervous system), agents (executive) and applications (interface).</p><h3>Three operating models</h3><p>Centralized gives fast capability and strong governance. Federated gives business ownership. The AI factory, hub-and-spoke, gives reusable AI products at enterprise scale.</p>`],
    ['III', 'Maturity model', stepsHtml()],
    ['IV', 'Transformation roadmap', `<p><b>Foundation, 0–6 months:</b> controller and shield, pricing API, data platform, governance framework. <b>Acceleration, 6–12 months:</b> shopping-agent A/B test at 10%, triage system, scaling across business units. <b>Scale, 12–48 months:</b> federated AI, industry expansion, AI products as new revenue.</p>`],
    ['V', 'The $50B retail CEO scenario', `<p>"100 AI pilots across 15 regions. Spending millions. P&amp;L hasn't moved." The answer is portfolio rationalisation, from "let a thousand flowers bloom" to an AI factory.</p><table class="tbl"><thead><tr><th>Group</th><th class="n">Pilots</th><th>Profile</th><th>Action</th></tr></thead><tbody><tr><td>Scalers</td><td class="n">5–8</td><td>High impact, high feasibility</td><td>Product track</td></tr><tr><td>Lab experiments</td><td class="n">5–10</td><td>High impact, low feasibility</td><td>R&amp;D horizon 3</td></tr><tr><td>Quick wins</td><td class="n">15–20</td><td>Low impact, high feasibility</td><td>Automate</td></tr><tr><td>Distractions</td><td class="n">60–70</td><td>Low impact, low feasibility</td><td>Kill</td></tr></tbody></table>`],
    ['VI', 'Agent architecture and governance', `<p>Agents managing agents: a creative Merchant agent, a constrained Controller agent that never talks to the user, and a deterministic Logic Gate that checks prices against the live database. The Shield framework adds a price-lock API, a sentiment filter and a hard budget ceiling.</p>${tiers}`],
    ['VII', 'Sentinel triage', `<p>Score every ticket from 1 to 10. Routine (1–3) is auto-resolved. Complex (4–7) gets a human with an AI draft. Crisis (8–10) goes to an executive immediately. Four redlines lock the AI out: human safety, ethical and legal, privacy, and brand.</p>`],
    ['VIII', 'Model routing', `<p>Match the cost of compute to the value of the task. Routing 70% of traffic to small models saves 60–80% on inference. A one-second delay costs 7% of conversion. Stock checks go to deterministic APIs, never to an LLM.</p>`],
    ['IX', 'Agentic workflows', `<p>A copilot waits for commands. An agent anticipates needs, through a loop of perception, planning, action and reflection against the controller's guardrails.</p>`],
    ['X', 'Empathy-driven upsell', `<p>When loyalty data and live behaviour disagree, switch persona in context: move from transaction optimisation to relationship optimisation, and put lifetime value ahead of single-transaction margin.</p>`],
    ['XI', 'The bias trap and equity', `<p>A pricing model that gives 30% higher discounts to wealthy postcodes is algorithmic redlining. Kill it, then rebuild on equity-adjusted ROI with a parity constraint of at most 5% discount variance across segments.</p><div class="quote">"If the AI discriminates, the CEO testifies. Not the engineer."</div>`],
    ['XII', 'Shadow mode', `<p>Run AI in parallel on 1,000 real tickets without sending a reply, and compare tone, accuracy and speed with human agents. People adopt what they co-create: skeptic, observer, co-creator, champion.</p>`],
    ['XIII', 'The owner dilemma', `<p>When growth and legal disagree, the Office of AI Governance, reporting to the CEO, arbitrates. A soft halt keeps the model in shadow mode while a 48–72 hour golden window allows an equity-adjusted redesign.</p>`],
    ['XIV', 'AI economics', `<p>Three buckets: cost savings, revenue uplift and risk avoidance.</p><table class="tbl"><thead><tr><th>Board AI P&amp;L metric</th><th class="n">Before</th><th class="n">After</th><th class="n">Change</th></tr></thead><tbody><tr><td>Cost per order</td><td class="n">$4.50</td><td class="n">$3.20</td><td class="n">−29%</td></tr><tr><td>Customer acquisition cost</td><td class="n">$55</td><td class="n">$42</td><td class="n">−24%</td></tr><tr><td>Cross-sell ratio</td><td class="n">1.2</td><td class="n">1.8</td><td class="n">+50%</td></tr></tbody></table><p class="note">Illustrative scenario figures from the guide.</p>`],
    ['XV', 'Industry AI', `<p>Banking (trust and regulatory compliance), healthcare (clinical validation), manufacturing (digital twins and predictive maintenance), public sector (inclusion and public trust), and pharma cross-pollination through federated learning.</p>`],
    ['XVI', 'Execution and change management', `<p>Crawl (0–3 months): shadow mode, data readiness, governance. Walk (3–9 months): co-creation pilots and A/B tests. Run (9–18 months): autonomous deployment and cross-business scaling.</p>`],
    ['XVII', 'AI leadership and legacy', `<p>Four leadership pillars: visionary realism, cognitive empathy, governance catalyst and narrative power. The algorithm will be obsolete in 24 months. The legacy is the culture of responsible AI you build.</p>`],
    ['XVIII', 'Executive talking points', `<ul class="tp">${[['Pilots', 'No path to P&L? It\'s a hobby.'], ['Speed', '"Perfect data" costs more than "good enough" plus iterating.'], ['Tech debt', 'Ferrari on a dirt road. Pave first.'], ['Vendor lock-in', 'Don\'t marry one model. Orchestrate so you can swap brains.'], ['RAG', 'Don\'t train AI. Give it a library card for real-time lookup.'], ['Agents', 'Copilot waits. Agent anticipates.'], ['Human value', 'AI handles volume. Humans handle judgment.'], ['Governance', 'AI governance under the CEO, not buried in IT.'], ['Transparency', 'If you can\'t explain it to a regulator, don\'t ship it.'], ['Regulation', 'The EU AI Act is a competitive moat for trusted brands.'], ['Culture', 'Tech decays in 24 months. Culture endures for decades.'], ['Buy vs build', 'Buy the platform. Build the moat.']].map(([k, v]) => `<li><b>On ${k.toLowerCase()}</b>${esc(v)}</li>`).join('')}</ul><p class="note">12 of the guide's 26 talking points.</p>`],
    ['XIX', 'Exercises for 12 weeks', `<ol class="weeks">${['P&L heatmap', 'Agentic upsell', 'Kill switch', 'Golden record', 'Model choice', 'Day in the life and Sentinel', 'Owner dilemma', 'Bias trap', 'Middle management', 'Pharma cross-pollination', 'GPU vs headcount', 'Legacy'].map((w, i) => `<li><b>Week ${i + 1}</b><strong>${w}</strong></li>`).join('')}</ol>`],
    ['XX', 'Top five failure factors', `<ul class="bul"><li>No executive ownership: AI delegated to IT, no board visibility.</li><li>Poor data quality: building models before foundations.</li><li>Talent shortage: no AI roles, no operating model, no AI translators.</li><li>Fragmented initiatives: 100 POCs and shadow AI, no portfolio strategy.</li><li>Weak governance: no ethics board, no R.A.I.S.E., no governance office.</li></ul>`],
    ['XXI', 'Senior partner\'s cheat sheet', `<p><b>Be decisive:</b> kill 60–70% of pilots and focus on 5–8 scalers. <b>Be empathetic:</b> design augmentation, not replacement. <b>Be fiduciary:</b> equity-adjusted ROI, circuit breakers and Sentinel are fiduciary duty, not compliance checkboxes.</p>`],
  ];
  write('tools/reference-guide.html', page(b, 'insights.html', { title: 'Enterprise AI Reference Guide · Rajkumar Rajagobalan', desc: 'The operating manual behind the Atlas Framework: 21 parts on strategy, architecture, governance and value.', canon: '/insights/enterprise-ai-reference-guide' },
    phead(b, crumbs('Reference Guide'), 'Enterprise AI Reference Guide', { sub: 'The framework is the dashboard. This guide is the operating manual: the context behind every card, exercise and talking point.', meta: ['Companion to Framework v8', 'Enterprise AI'], fig: ['21 parts', 'from strategic foundation to the senior partner\'s cheat sheet'] }) + `
<section>
  <div class="wrap doc">
    <nav class="toc" aria-label="Contents">${parts.map(p => `<a href="#part-${p[0].toLowerCase()}">${p[0]}. ${esc(p[1])}</a>`).join('')}</nav>
    <div>
      ${parts.map(p => `<article class="part" id="part-${p[0].toLowerCase()}"><span class="pn2">Part ${p[0]}</span><h2>${esc(p[1])}</h2>${p[2]}</article>`).join('\n      ')}
      <p class="note">Preview: each part is condensed here. The full guide text moves over when the site is rebuilt from its source.</p>
      <p style="margin-top:20px"><a class="btn p" href="framework.html">Open the interactive framework</a></p>
    </div>
  </div>
</section>`));

  // ---------- Atlas (formerly AI Transformation Command Center) ----------
  const ATLAS = 'https://atlas.rajagobalan.com/';
  // modules as shown in the live Atlas app (checked 15 Dec 2026)
  const caps = [['Executive dashboard', 'Portfolio health score, active initiatives, value realisation and the governance inbox in one view.'], ['Transformation Office', 'Portfolios and a project register, with Scale, Soft Halt and Stop decisions for each initiative.'], ['Benefits register', 'Baseline and target values per project, for board-defensible value realisation.'], ['Governance inbox', 'Risks, decisions and review-before-accept proposals waiting for a ruling.'], ['Six Pillars readiness', 'The 37 foundation capabilities of the Atlas Framework, tracked across its six pillars.'], ['Maturity model and playbook', 'Where the organisation sits on the five-stage maturity path, with playbook framing for the next step.'], ['AI Coach and knowledge base', 'An AI coach to ask about the transformation, backed by a knowledge base and the reference material.'], ['12-week program and CEO scenarios', 'The weekly leadership programme, plus a briefing library of 14 board scenarios and 26 talking points.']];
  const projects = [['Customer Service Automation', 'Active', 120000, 240], ['Predictive Demand Supply Chain', 'Planning', 250000, 310], ['Personalized Product Recommendation', 'Active', 85000, 190], ['AI Contract Security Review', 'Completed', 60000, 280]];
  const uses = {
    Healthcare: [['Predictive Patient Readmission Prevention', 'High', 'Medium', 240], ['AI-Powered Medical Coding Automation', 'High', 'High', 310], ['Clinical Trial Cohort Optimization', 'Medium', 'Low', 180]],
    Finance: [['Real-Time AI Fraud Detection', 'Critical', 'Medium', 420], ['Automated Loan Underwriting Assistant', 'High', 'High', 280], ['Conversational AI Wealth Advisor', 'Medium', 'High', 190]],
    Manufacturing: [['Predictive Maintenance in Manufacturing', 'High', 'Medium', 340], ['AI Automated Visual Quality Inspection', 'High', 'High', 270], ['Supply Chain Intelligent Inventory Optimization', 'Medium', 'Medium', 220]],
    Retail: [['AI Dynamic Pricing Optimization', 'High', 'Medium', 290], ['Automated Inventory Replenishment Engineering', 'High', 'High', 250], ['Hyper-Personalized Promotion Engine', 'Medium', 'High', 210]],
  };
  const money = n => '$' + n.toLocaleString('en-US');
  write('tools/atlas.html', page(b, 'insights.html', { title: 'Atlas · Enterprise AI Transformation Operating System · Rajkumar Rajagobalan', desc: 'Atlas is the enterprise AI transformation operating system: vision, portfolios, projects, the six pillars, evidence and value realisation in one place.', canon: '/apps/atlas' },
    phead(b, crumbs('Atlas'), 'Atlas', { sub: 'The enterprise AI transformation operating system: one place for vision, portfolios, projects, the six pillars, evidence and value realisation. Formerly the AI Transformation Command Center.', meta: ['Application', 'Live at atlas.rajagobalan.com'], fig: ['8', 'modules in the live app'] }) + `
<section class="launch">
  <div class="wrap"><div class="launchbar"><div><b>Atlas is live</b><span>The full app at atlas.rajagobalan.com opens in a new tab.</span></div><a class="btn p" href="${ATLAS}" target="_blank" rel="noopener">Open Atlas</a></div></div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>Quick demo</h2><p>A taste of the ideas on sample data for a mid-size enterprise. The full experience is in Atlas.</p></div>
    <div class="tabs" role="tablist" aria-label="Demo views">
      <button role="tab" aria-selected="true" aria-controls="v-portfolio" id="t-portfolio">Portfolio</button>
      <button role="tab" aria-selected="false" aria-controls="v-maturity" id="t-maturity">Maturity</button>
      <button role="tab" aria-selected="false" aria-controls="v-roi" id="t-roi">ROI simulator</button>
      <button role="tab" aria-selected="false" aria-controls="v-discovery" id="t-discovery">Discovery</button>
    </div>
    <div class="pane" role="tabpanel" id="v-portfolio" aria-labelledby="t-portfolio">
      <h3>Portfolio</h3><p>Every AI project's phase, investment and estimated return.</p>
      <div class="scroll"><table class="tbl"><thead><tr><th>Project</th><th>Status</th><th class="n">Spend</th><th class="n">Est. ROI</th></tr></thead><tbody>
      ${projects.map(p => `<tr><td>${p[0]}</td><td><span class="st${p[1] === 'Active' ? ' a' : p[1] === 'Completed' ? ' c' : ''}">${p[1]}</span></td><td class="n">${money(p[2])}</td><td class="n">${p[3]}%</td></tr>`).join('')}
      </tbody></table></div>
      <div class="kpis"><div><b>${money(projects.reduce((n, p) => n + p[2], 0))}</b><span>Total spend</span></div><div><b>${Math.round(projects.reduce((n, p) => n + p[2] * p[3], 0) / projects.reduce((n, p) => n + p[2], 0))}%</b><span>Spend-weighted ROI</span></div><div><b>${projects.length}</b><span>Projects</span></div></div>
    </div>
    <div class="pane" role="tabpanel" id="v-maturity" aria-labelledby="t-maturity" hidden>
      <h3>Maturity self-assessment</h3><p>Score each domain from 1 to 4.</p>
      <div id="sliders"></div>
      <div class="kpis"><div><b id="mavg">2.4</b><span>Average score out of 4</span></div><div><b id="mstage">AI Scaling</b><span>Framework maturity stage</span></div></div>
      <div style="margin-top:18px" id="msteps">${stepsHtml(2)}</div>
    </div>
    <div class="pane" role="tabpanel" id="v-roi" aria-labelledby="t-roi" hidden>
      <h3>ROI and financial projections</h3><p>Annual figures in US dollars.</p>
      <form class="form" id="roi">
        <label>Current revenue<input type="number" id="r-rev" value="10000000" min="0" step="100000" inputmode="numeric"></label>
        <label>Current cost<input type="number" id="r-cost" value="8000000" min="0" step="100000" inputmode="numeric"></label>
        <label>Implementation spend<input type="number" id="r-spend" value="500000" min="1" step="10000" inputmode="numeric"></label>
        <label>Revenue growth %<input type="number" id="r-g" value="15" min="0" max="100" step="1" inputmode="decimal"></label>
        <label>Operational savings %<input type="number" id="r-s" value="10" min="0" max="100" step="1" inputmode="decimal"></label>
      </form>
      <div class="kpis" id="roiout"></div>
    </div>
    <div class="pane" role="tabpanel" id="v-discovery" aria-labelledby="t-discovery" hidden>
      <h3>Discovery</h3><p>Ranked AI use cases by industry, impact and feasibility.</p>
      <div class="form" style="max-width:320px;margin-bottom:16px"><label>Industry<select id="ind">${Object.keys(uses).map(k => `<option>${k}</option>`).join('')}</select></label></div>
      <div class="scroll"><table class="tbl"><thead><tr><th>Use case</th><th>Impact</th><th>Feasibility</th><th class="n">Est. ROI</th></tr></thead><tbody id="uses"></tbody></table></div>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>What's inside Atlas</h2><p>The live app runs the whole transformation, from portfolio to board reporting.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">${caps.map(c => `<article class="card"><h3>${c[0]}</h3><p>${c[1]}</p></article>`).join('')}</div>
    <p style="margin-top:28px"><a class="btn p" href="${ATLAS}" target="_blank" rel="noopener">Open Atlas</a></p>
    <p class="note" style="margin-top:20px">Related: <a href="framework.html" style="color:var(--red)">Framework</a> and <a href="reference-guide.html" style="color:var(--red)">Reference Guide</a>.</p>
  </div>
</section>`,
    `<script>
{
  const tabs = [...document.querySelectorAll('[role=tab]')];
  function show(t) { tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); }
  tabs.forEach((t, i) => { t.addEventListener('click', () => show(t)); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; show(n); n.focus(); } }); });

  const D = [['Strategy', 3], ['Data assets', 2], ['Technology', 3], ['People and culture', 2], ['Governance', 2]];
  const S = ['AI Curiosity', 'AI Experimentation', 'AI Scaling', 'AI-Driven', 'AI-Native'];
  const sl = document.getElementById('sliders');
  sl.innerHTML = D.map((d, i) => '<div class="rng"><label for="m' + i + '">' + d[0] + '</label><input type="range" id="m' + i + '" min="1" max="4" step="1" value="' + d[1] + '"><b id="mv' + i + '">' + d[1] + '/4</b></div>').join('');
  function mat() {
    const v = D.map((_, i) => +document.getElementById('m' + i).value);
    v.forEach((x, i) => document.getElementById('mv' + i).textContent = x + '/4');
    const avg = v.reduce((a, c) => a + c, 0) / v.length;
    const st = Math.min(4, Math.max(0, Math.round((avg - 1) / 3 * 4)));
    document.getElementById('mavg').textContent = avg.toFixed(1);
    document.getElementById('mstage').textContent = S[st];
    document.querySelectorAll('#msteps li').forEach((li, i) => li.classList.toggle('on', i === st));
  }
  sl.addEventListener('input', mat); mat();

  const f = n => '$' + Math.round(n).toLocaleString('en-US');
  const val = id => Math.max(0, +document.getElementById(id).value || 0);
  function roi() {
    const up = val('r-rev') * val('r-g') / 100, sv = val('r-cost') * val('r-s') / 100, sp = Math.max(1, val('r-spend')), tot = up + sv;
    const k = [[f(up), 'Revenue uplift'], [f(sv), 'Cost savings'], [f(tot), 'Total annual benefit'], [f(tot - sp), 'Net benefit, year 1'], [Math.round(tot / sp * 100) + '%', 'Estimated ROI'], [(tot > 0 ? (sp / (tot / 12)).toFixed(1) + ' mo' : 'n/a'), 'Payback period']];
    document.getElementById('roiout').innerHTML = k.map(x => '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>').join('');
  }
  document.getElementById('roi').addEventListener('input', roi);
  document.getElementById('roi').addEventListener('submit', e => e.preventDefault());
  roi();

  const U = ${json(uses)};
  const ind = document.getElementById('ind');
  function disc() { document.getElementById('uses').innerHTML = U[ind.value].map(u => '<tr><td>' + u[0] + '</td><td>' + u[1] + '</td><td>' + u[2] + '</td><td class="n">' + u[3] + '%</td></tr>').join(''); }
  ind.addEventListener('change', disc); disc();
}
</script>`));

  // ---------- Diary ----------
  const weeks = ['Economic discipline', 'Intelligence & autonomy', 'Strategic value pools', 'Data foundations', 'Architecture as economics', 'Bounded autonomy', 'Decision rights', 'Trust & legitimacy', 'Earned adoption', 'Industry advantage', 'Value realization', 'Leadership legacy'];
  const phases = [['Build the foundation', 0], ['Shape the enterprise', 4], ['Lead the transformation', 8]];
  write('tools/diary.html', page(b, 'insights.html', { title: 'AI Leadership Diary · Rajkumar Rajagobalan', desc: 'A private twelve-week space for leaders to reflect on AI, decisions and leadership.', canon: '/diary' },
    phead(b, crumbs('AI Leadership Diary'), 'AI Leadership Diary', { sub: 'A private, twelve-week space to reflect on AI, decisions and leadership, one theme each week.', meta: ['Private app', 'Access by request'], fig: ['12 weeks', 'in three phases, from economic discipline to leadership legacy'] }) + `
<section>
  <div class="wrap">
    <div class="head"><h2>Twelve weeks, three phases</h2><p>Each week pairs a reading with space for your own reflection.</p></div>
    ${phases.map(([name, s], k) => `<div class="phase"><h3>Phase ${k + 1}: ${name} <span style="color:var(--mute);font-weight:500;font-size:16px">weeks ${s + 1}–${s + 4}</span></h3><ol class="weeks">${weeks.slice(s, s + 4).map((w, i) => `<li><b>Week ${s + i + 1}</b><strong>${esc(w)}</strong></li>`).join('')}</ol></div>`).join('')}
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>What's inside</h2><p>Everything stays in your own private diary.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">
      <article class="card"><span class="tag">Navigate</span><h3>12-week navigator</h3><p>Move through the weeks at your own pace and see where you are in the programme.</p></article>
      <article class="card"><span class="tag">Read</span><h3>Weekly reading</h3><p>A focused reading for each theme to frame the week's reflection.</p></article>
      <article class="card"><span class="tag">Reflect</span><h3>Reflections</h3><p>Write up to 20,000 characters a week. A heatmap shows how consistently you reflect.</p></article>
      <article class="card"><span class="tag">Principles</span><h3>R.A.I.S.E. manifesto</h3><p>Robustness, accountability, interpretability, security and ethics, as a personal leadership standard.</p></article>
      <article class="card"><span class="tag">Your data</span><h3>Backup and restore</h3><p>Export your diary as a JSON file and import it again, up to 600 KB.</p></article>
    </div>
  </div>
</section>
<section>
  <div class="wrap" style="max-width:820px">
    <div class="head"><h2>How access works</h2></div>
    <ol class="bul" style="counter-reset:none">
      <li>Sign up with email and password, or with Google.</li>
      <li>Verify your email address.</li>
      <li>Your access request is reviewed and approved.</li>
      <li>Sign in and start week 1.</li>
    </ol>
    <p style="margin-top:28px"><a class="btn p" href="${LIVE}/diary">Open the diary</a></p>
    <p class="note">The diary is a separate signed-in app on the live site. It is not indexed by search engines.</p>
  </div>
</section>`));
};
