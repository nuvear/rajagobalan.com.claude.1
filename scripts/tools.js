// Tool pages: Framework, Reference Guide, Atlas (formerly Command Center), AI Leadership Diary.
// Content taken from the live pages on www.rajagobalan.com (15 Dec 2026).
module.exports = function ({ page, phead, esc, write, LIVE, bullets }) {
  const b = '../';
  const crumbs = (name, parent = ['insights.html', 'Insights']) => [['index.html', 'Home'], parent, [null, name]];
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

  // The framework now lives on the Atlas page; keep the old address working.
  write('tools/framework.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Atlas Framework · Rajkumar Rajagobalan</title>
<meta http-equiv="refresh" content="0; url=atlas.html#framework"><link rel="canonical" href="${LIVE}/en/apps/atlas"></head>
<body><p>The Atlas Framework is now part of the <a href="atlas.html#framework">Atlas page</a>.</p></body></html>
`);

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
  write('tools/reference-guide.html', page(b, 'tools', { title: 'Enterprise AI Reference Guide · Rajkumar Rajagobalan', desc: 'The operating manual behind the Atlas Framework: 21 parts on strategy, architecture, governance and value.', canon: '/insights/enterprise-ai-reference-guide' },
    phead(b, crumbs('Reference Guide', ['tools/atlas.html', 'Atlas']), 'Enterprise AI Reference Guide', { sub: 'The long-form manual behind Atlas: the reasoning behind every pillar, card and talking point. To run the framework, use the Atlas app.', meta: ['Companion to the Atlas Framework v8', 'Enterprise AI'], fig: ['21 parts', 'from strategic foundation to the senior partner\'s cheat sheet'] }) + `
<section>
  <div class="wrap doc">
    <nav class="toc" aria-label="Contents">${parts.map(p => `<a href="#part-${p[0].toLowerCase()}">${p[0]}. ${esc(p[1])}</a>`).join('')}</nav>
    <div>
      ${parts.map(p => `<article class="part" id="part-${p[0].toLowerCase()}"><span class="pn2">Part ${p[0]}</span><h2>${esc(p[1])}</h2>${p[2]}</article>`).join('\n      ')}
      <p class="note">Preview: each part is condensed here. The full guide text moves over when the site is rebuilt from its source.</p>
      <p style="margin-top:20px"><a class="btn p" href="atlas.html">See Atlas: the framework and the app</a></p>
    </div>
  </div>
</section>`));

  // ---------- Atlas: the framework (method) and the app (software) on one page ----------
  const ATLAS = 'https://atlas.rajagobalan.com/';
  // app modules as shown in the live Atlas app (checked 15 Dec 2026)
  const caps = [['Executive dashboard', 'Portfolio health score, active initiatives, value realisation and the governance inbox in one view.'], ['Transformation Office', 'Portfolios and a project register, with Scale, Soft Halt and Stop decisions for each initiative.'], ['Benefits register', 'Baseline and target values per project, for board-defensible value realisation.'], ['Governance inbox', 'Risks, decisions and review-before-accept proposals waiting for a ruling.'], ['Six Pillars readiness', 'All 37 checkpoints of the framework, tracked and saved as you go.'], ['Maturity model and playbook', 'Where the organisation sits on the five-stage path, with playbook framing for the next step.'], ['AI Coach and knowledge base', 'An AI coach to ask about the transformation, backed by a knowledge base and reference material.'], ['12-week program and CEO scenarios', 'The weekly leadership programme, plus 14 board scenarios and 26 talking points.']];
  write('tools/atlas.html', page(b, 'tools', { title: 'Atlas · Enterprise AI Transformation · Rajkumar Rajagobalan', desc: 'Atlas is a framework and an app for enterprise AI transformation: six pillars, a five-stage maturity path, and one place to run portfolios, value and governance.', canon: '/apps/atlas' },
    phead(b, [['index.html', 'Home'], [null, 'Atlas']], 'Atlas', { sub: 'My approach to enterprise AI transformation, in two parts: the Atlas Framework, which says what to build and in what order, and the Atlas app, where you run it.', meta: ['Framework v8', 'App live at atlas.rajagobalan.com'], fig: ['6 pillars', '37 checkpoints, five maturity stages'] }) + `
<section class="launch">
  <div class="wrap"><div class="launchbar"><div><b>Run it in the Atlas app</b><span>Track the 37 checkpoints, your portfolio, value and governance at atlas.rajagobalan.com.</span></div><a class="btn p" href="${ATLAS}" target="_blank" rel="noopener">Open Atlas</a></div></div>
</section>
<section id="framework">
  <div class="wrap">
    <div class="head"><h2>The framework: six pillars</h2><p>Business strategy on top, data, technology and operating model in the middle, governance and value underneath.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">${pillars.map((p, i) => `<article class="card"><span class="tag">Pillar ${i + 1} · ${p[3].length} checkpoints</span><h3>${esc(p[0])}</h3><p><strong>${esc(p[1])}</strong> ${esc(p[2])}</p></article>`).join('')}</div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Five stages of maturity</h2><p>From small pilots with no strategy to AI-native business processes. Atlas shows which stage you are in.</p></div>
    ${stepsHtml(-1)}
  </div>
</section>
<section id="app">
  <div class="wrap">
    <div class="head"><h2>The app: what's inside Atlas</h2><p>Everything the framework asks for, in one working tool, from portfolio to board reporting.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">${caps.map(c => `<article class="card"><h3>${c[0]}</h3><p>${c[1]}</p></article>`).join('')}</div>
    <p style="margin-top:28px"><a class="btn p" href="${ATLAS}" target="_blank" rel="noopener">Open Atlas</a></p>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Go deeper</h2><p>The background reading behind Atlas.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))">
      <article class="card"><span class="tag">Reading</span><h3>Enterprise AI Reference Guide</h3><p>The long-form manual: the reasoning behind every pillar, card and talking point, in 21 parts.</p><a class="more" href="reference-guide.html">Read the guide</a></article>
      <article class="card"><span class="tag">Reflection</span><h3>AI Leadership Diary</h3><p>A private place to reflect each week while you work through the 12-week programme.</p><a class="more" href="diary.html">Open the diary</a></article>
    </div>
  </div>
</section>`));

  // ---------- Diary ----------
  const weeks = ['Economic discipline', 'Intelligence & autonomy', 'Strategic value pools', 'Data foundations', 'Architecture as economics', 'Bounded autonomy', 'Decision rights', 'Trust & legitimacy', 'Earned adoption', 'Industry advantage', 'Value realization', 'Leadership legacy'];
  const phases = [['Build the foundation', 0], ['Shape the enterprise', 4], ['Lead the transformation', 8]];
  write('tools/diary.html', page(b, 'tools', { title: 'AI Leadership Diary · Rajkumar Rajagobalan', desc: 'A private twelve-week space for leaders to reflect on AI, decisions and leadership.', canon: '/diary' },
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
