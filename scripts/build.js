// Builds the interior pages and the Japanese home page from the data below.
// Run from the repository root: node scripts/build.js
// The English home page (index.html) is written by hand and shares assets/site.css.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const BRIDGE = fs.readFileSync(path.join(ROOT, 'assets/bridge.svg.html'), 'utf8');
const LINKEDIN = 'https://www.linkedin.com/in/rajkumar-rajagobalan/';
const EMAIL = 'raj@innuir.com';
const LIVE = 'https://www.rajagobalan.com';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- content (synced with LinkedIn, 15 Dec 2026) ----------
const experience = [
  { slug: 'minervia-partners', loc: 'Singapore', org: 'Minervia Partners', title: 'AI Transformation Advisor', period: 'Sep 2026 – now', place: 'Singapore · hybrid, part-time', now: true,
    fig: ['SAP BTP', 'agents with Claude for estimation, migration analysis and pre-sales'],
    intro: 'Helping SAP partners in Japan rebuild their workforce and delivery model for the AI era.',
    points: ['Advise partner leadership on AI transformation strategy, linking AI adoption to business growth, operational excellence and customer success.',
      'Design and run hands-on AI enablement programmes that take consultants from first use to AI-assisted delivery on real client work.',
      'Build working AI agents and analysis tools on SAP BTP and Claude that partners use in estimation, migration analysis and pre-sales.'],
    skills: ['AI agents', 'AI strategy', 'SAP BTP', 'Pre-sales'] },
  { slug: 'capgemini-apac-delivery-gpo', loc: 'Singapore', org: 'Capgemini Engineering', title: 'Senior Director, Head of Delivery & Global Program Office, APAC', period: 'Jun 2021 – Sep 2025', place: 'Tokyo, then Singapore from Feb 2022',
    fig: ['€160M', 'portfolio of 320+ projects at a 35.4% margin and 4.5/5 client satisfaction'],
    intro: 'Led APAC engineering delivery for Capgemini Engineering, owning P&L, client strategy and governance across a 2,000+ person delivery organisation, with program directors for Japan, China, Australia, India, the Middle East and Southeast Asia reporting to me.',
    points: ['Directed a €160M portfolio of 320+ projects at a 35.4% profit margin and 4.5/5 client satisfaction.',
      'Served as senior sponsor on key client programmes, working directly with client executives on scope, risk and outcomes, and stepping in to recover at-risk projects.',
      'Led the post-acquisition integration of Altran into Capgemini, redesigning bid, delivery, risk and governance processes across APAC.',
      'Launched an AI efficiency pod that took predictive-maintenance and delivery-automation use cases from pilot to production across the portfolio.',
      'Built program management frameworks, standards and tooling, and coached delivery leads to run them.',
      'Head of Global Program Office APAC (2021–2023), then Head of Delivery APAC (2024–2025).'],
    skills: ['Team leadership', 'P&L management', 'Program management', 'Stakeholder management', 'Build-Operate-Transfer'] },
  { slug: 'capgemini-japan', loc: 'Japan', org: 'Capgemini Engineering', title: 'Director & Country Head, Digital Engineering and Manufacturing Services', period: 'Sep 2017 – Jun 2021', place: 'Japan',
    fig: ['€20M+', 'revenue in three years, team grown from 3 to 70 engineers'],
    intro: 'Grew Capgemini Engineering\'s digital engineering business in Japan to €20M+ revenue in three years.',
    points: ['Grew the team from 3 to 70 engineers, establishing Capgemini Engineering as a trusted partner in the Japanese market.',
      'Advised executives across the Toyota ecosystem, MHI, Hitachi and healthcare OEMs on PLM, MES and IIoT programmes.',
      'Advanced model-based systems engineering (MBSE) for autonomous and connected-vehicle programmes.',
      'Led cybersecurity audit programmes aligned with Japan\'s Society 5.0 strategy.',
      'Promoted to Senior Director, Head of Global Program Office APAC, in June 2021.'],
    skills: ['Team leadership', 'Engineering delivery management', 'Stakeholder management'] },
  { slug: 'hcl-eli-lilly-co-innovation-lab', loc: 'Singapore', org: 'HCLTech', title: 'General Manager, Eli Lilly Co-Innovation Lab', period: 'Apr 2011 – Sep 2013', place: 'Singapore',
    fig: ['9 of 42', 'proof-of-value initiatives moved to production in 18 months'],
    intro: 'Led HCL\'s co-innovation lab with Eli Lilly, where technology and pharma R&D teams worked as one to take ideas from pilot to production.',
    points: ['Delivered 42 proof-of-value initiatives and moved 9 into production within 18 months, earning a Best Project Award from Lilly senior executives.',
      'Designed the governance and innovation framework that took ideas through incubation and into production handoff.',
      'Partnered with Lilly R&D and business leaders to choose and prioritise use cases by business value.',
      'Built social, mobile, analytics and cloud solutions to improve pharmaceutical operations and clinical decision support.'],
    skills: ['Stakeholder management', 'Innovation governance'] },
  { slug: 'mahindra-satyam-pfizer-japan', loc: 'Japan', org: 'Tech Mahindra (formerly Mahindra Satyam)', title: 'Portfolio Manager & Head of Application Management Services, Pfizer Japan', period: 'Jan 2006 – Jan 2011', place: 'Japan',
    fig: ['120+', 'enterprise applications run to Japanese quality standards'],
    intro: 'Built and scaled the outsourced application management organisation for Pfizer Japan through an ITIL-based service transformation.',
    points: ['Drove application rationalisation, vendor consolidation and a PMO rollout that raised service quality and cut cost.',
      'Served as the client\'s primary delivery leader, working with Pfizer Japan IT and business leaders on service levels, priorities and roadmaps.',
      'Expanded the business into the automotive sector, leading Six Sigma-certified consultants on quality engagements with global OEM parts suppliers.'],
    skills: ['Customer success', 'Service transformation'] },
  { slug: 'dassault-systemes-delmia', loc: 'Japan', org: 'Dassault Systèmes', title: 'Senior Consultant, then Assistant Manager, Digital Manufacturing', period: 'Mar 1999 – Dec 2005', place: 'Japan',
    fig: ['5', 'major Japanese manufacturers served, starting with Toyota'],
    intro: 'Led digital manufacturing consulting for Toyota in Japan, delivering digital factory initiatives to eliminate physical prototyping for new vehicle production.',
    points: ['Extended the practice to Nissan, Mitsubishi Heavy Industries, Hitachi and Makino Japan, streamlining production processes across automotive and heavy manufacturing.',
      'Worked on site with client engineering and production teams to turn simulation and virtual-factory models into changes on the shop floor.',
      'Promoted to Assistant Manager, leading consultant teams on multi-client programmes.'],
    skills: ['Engineering delivery management', 'Digital manufacturing'] },
  { slug: 'ys-inc-factory-automation', loc: 'Japan', org: 'Y.S Inc.', title: 'Technical Engineer', period: 'Jan 1995 – Oct 1996', place: 'Japan',
    fig: ['PLC', 'factory automation for electro-ceramics manufacturing'],
    intro: 'Designed and programmed PLC-based factory automation systems for electro-ceramics manufacturing, the hands-on engineering start to my career in Japan.',
    points: [], skills: ['Factory automation'] },
];

const ventures = [
  { slug: 'innuir', name: 'Innuir', role: 'Founder & CEO', period: 'Aug 2026 – now', place: 'Singapore', now: true,
    fig: ['Continuity', 'of care across providers, privacy-first by design'],
    tagline: 'Building the health identity layer the system is missing.',
    intro: 'Innuir is a health tech venture building a longitudinal patient identity platform that gives individuals continuity across providers, and gives healthcare systems the intelligence to deliver connected, AI-enabled care.',
    points: ['Architecting the strategic vision, product roadmap and go-to-market for a privacy-first health data layer designed for cross-provider interoperability.',
      'Designing consent and data-sharing frameworks with auditability, traceability and minimum-necessary access as foundational principles.',
      'Evaluating and assembling the AI/ML technology stack for patient support, connected care and IoMT integration.'],
    quote: 'The healthcare system doesn\'t have a data problem. It has a continuity problem.' },
  { slug: 'nuvear', name: 'Nuvear', role: 'Founder', period: 'Oct 2025 – now', place: 'Singapore', now: true,
    fig: ['Digital twin', 'of the individual, built for shared decisions'],
    tagline: 'Researching a digital twin of the individual: a model that answers "What might this change mean for my health?"',
    intro: 'Nuvear explores how a person\'s physiology, habits and environment interact over time, so that a person and their care team can explore possible outcomes, see the uncertainty around them, and decide together.',
    points: ['Setting the research vision and the model architecture for a twin that evolves as the person changes.',
      'Framing outcome exploration around uncertainty, not single predictions, so the twin supports shared decisions and doesn\'t replace clinical judgment.',
      'Working on AI/ML approaches to longitudinal health modelling, building on the patient-identity foundation at Innuir.'] },
  { slug: 'aagnaa', name: 'Aagnaa', role: 'Founder & Chief Innovation Officer', period: 'Sep 2013 – Aug 2017', place: 'Singapore',
    fig: ['$700K', 'angel funding, from concept to product-market execution'],
    tagline: 'A venture at the intersection of IoT, augmented reality and retail analytics.',
    intro: 'Aagnaa Private Limited took an idea from concept through $700K in angel funding to product-market execution.',
    points: ['Built immersive shopping experiences bridging physical and digital retail for traditional apparel markets across Singapore and India.',
      'Secured patents for novel digitisation techniques and established R&D partnerships with leading research institutions.',
      'Developed a real-time data collection and analytics platform to personalise customer journeys and increase basket size.'] },
];

const education = [
  { slug: 'stanford-executive-program', name: 'Stanford Executive Program', school: 'Stanford Graduate School of Business', period: 'Oct 2025 – Feb 2026',
    sum: 'Leadership, strategy and global business at Stanford Graduate School of Business.',
    points: ['The flagship executive programme at Stanford GSB, covering global management, corporate strategy, executive leadership, organisational design and financial decision-making under uncertainty.',
      'Global strategy: adapting business models to rapid digital disruption.',
      'Leadership: authentic leadership and running high-performance organisations.',
      'Innovation ecosystems: a practical look at Silicon Valley innovation models.'] },
  { slug: 'mit-coo-program', name: 'Chief Operating Officer Program', school: 'Massachusetts Institute of Technology', period: 'Dec 2022 – Oct 2023',
    sum: 'Operational excellence, enterprise transformation and strategic decision-making at global scale.', points: [] },
  { slug: 'anaheim-university-mba', name: 'Master of Business Administration (MBA)', school: 'Anaheim University', period: 'Oct 2006 – Mar 2008',
    sum: 'A business administration foundation connecting technology leadership, enterprise operations and international management.', points: [] },
  { slug: 'shizuoka-university-systems-engineering', name: 'Master of Engineering, Systems Engineering', school: 'Shizuoka University, Japan', period: 'Nov 1996 – Feb 1999', grade: 'A+',
    sum: 'Japanese engineering discipline and the systems thinking behind complex, interconnected systems.', points: [] },
  { slug: 'madras-institute-technology-electronics', name: 'Bachelor of Technology, Electronics', school: 'Madras Institute of Technology', period: '1991 – 1994',
    sum: 'An electronics engineering foundation for factory automation, manufacturing systems and digital engineering.', points: [] },
  { slug: 'american-college-physics', name: 'Bachelor of Science, Physics', school: 'The American College', period: 'Jun 1988 – Apr 1991',
    sum: 'The physics foundation behind a systems-oriented engineering and technology career.', points: [] },
];

const certs = [
  ['Stanford Executive Program – Flex', 'Stanford Graduate School of Business', 'Feb 2026', 'Executive leadership'],
  ['AWS Partner: Generative AI Essentials', 'Amazon Web Services', 'Sep 2024', 'Generative AI'],
  ['EGN Singapore Member', 'EGN Group', 'Jul 2024', 'Executive network'],
  ['Chief Operating Officer Program', 'MIT Professional Education', 'Oct 2023', 'Operations leadership'],
  ['No Code AI and Machine Learning: Building Data Science Solutions', 'MIT Professional Education', 'Oct 2023', 'Applied AI'],
  ['Designing and Building AI Products and Services', 'MIT Professional Education', 'Sep 2023', 'Applied AI'],
  ['Internet of Things (IoT) Design and Application', 'MIT Professional Education', 'Sep 2023', 'IoT'],
  ['BTA Certified Blockchain Solution Architect', 'Blockchain Training Alliance', 'Aug 2019', 'Blockchain'],
  ['Data Science Associate', 'EMC', 'Feb 2013', 'Data science'],
];

const tools = [
  ['Atlas', 'Atlas', 'My enterprise AI transformation framework and the app that runs it: six pillars, five maturity stages, and one place for portfolios, value and governance.', 'tools/atlas.html', 'Meet Atlas'],
  ['Reading', 'Enterprise AI Reference Guide', 'The long-form manual behind Atlas: the reasoning behind every pillar, card and talking point.', 'tools/reference-guide.html', 'Read the guide'],
];
const ATLAS_APP = 'https://atlas.rajagobalan.com/';

// Book (live on the main site, its own design)
const BOOK = { url: `${LIVE}/using-ai-well/`, title: 'Using AI Well', sub: 'How AI assistants work, what they can do, and how to check their work',
  edition: 'First edition · 15 December 2026', parts: 6, chapters: 18, appendices: 8 };
function bookBand(lang, b = '') {
  const en = lang === 'en';
  const art = `<a class="bookart" href="${BOOK.url}" tabindex="-1" aria-hidden="true"><img src="${b}assets/book-art.jpg" alt="" width="1100" height="866" loading="lazy"></a>`;
  return `<section class="book" id="book"${en ? '' : ' lang="ja"'}><div class="wrap bookgrid">
  <div>
    <span class="kick">${en ? 'New book' : '新刊（英語）'}</span>
    <h2 lang="en">${BOOK.title}</h2>
    <p class="bsub">${en ? BOOK.sub + '.' : 'AIアシスタントの仕組み、できること、そして出力の確かめ方。'}</p>
    <p class="by"><span></span>Rajkumar Rajagobalan</p>
    <p class="ed">${en ? BOOK.edition : '2026年12月15日 初版'}</p>
    <p class="blurb">${en ? "For people who use AI assistants at work and at home and want to use them well. No programming needed." : '仕事でも家庭でもAIアシスタントを上手に使いたい方のための本です。プログラミングの知識は不要です。'}</p>
    <ul class="bfacts">${en ? `<li><b>${BOOK.parts}</b> parts</li><li><b>${BOOK.chapters}</b> chapters</li><li><b>${BOOK.appendices}</b> appendices</li>` : `<li><b>${BOOK.parts}</b>部</li><li><b>${BOOK.chapters}</b>章</li><li>付録<b>${BOOK.appendices}</b></li>`}</ul>
    <div class="cta"><a class="btn bw" href="${BOOK.url}">${en ? 'Start reading' : '読む（英語）'}</a></div>
  </div>
  ${art}
</div></section>`;
}

// AI Leadership Diary showcase (live app at /diary)
const DIARY = `${LIVE}/diary`;
const DWEEKS = [['Economic discipline', '経済的規律'], ['Intelligence & autonomy', '知性と自律'], ['Strategic value pools', '戦略的な価値の源泉'], ['Data foundations', 'データ基盤'], ['Architecture as economics', '経済としてのアーキテクチャ'], ['Bounded autonomy', '制約付きの自律'], ['Decision rights', '意思決定の権限'], ['Trust & legitimacy', '信頼と正当性'], ['Earned adoption', '納得による定着'], ['Industry advantage', '業界での優位'], ['Value realization', '価値の実現'], ['Leadership legacy', 'リーダーシップの遺産']];
function diaryBand(lang, b = '') {
  const en = lang === 'en';
  const tiles = DWEEKS.map((w, i) => `<li class="p${Math.floor(i / 4) + 1}"><b>${en ? 'Week' : '第'}${en ? ' ' : ''}${i + 1}${en ? '' : '週'}</b><span>${esc(en ? w[0] : w[1])}</span></li>`).join('');
  return `<section class="diary" id="diary"${en ? '' : ' lang="ja"'}><div class="wrap diarygrid">
  <div>
    <span class="kick">${en ? 'App · AI Leadership Diary' : 'アプリ · AI Leadership Diary'}</span>
    <h2>${en ? 'Twelve weeks to lead AI, not just approve it' : 'AIを「承認する」だけでなく、「率いる」ための12週間'}</h2>
    <p class="bsub">${en ? 'A private diary for leaders: one theme a week, a short reading, and space to write down what you decided and why.' : 'リーダーのための個人用ダイアリー。毎週ひとつのテーマ、短い読み物、そして何をなぜ決めたかを書き留める場所。'}</p>
    <ul class="dfacts">${en ? '<li>Three phases: foundation, enterprise, transformation</li><li>Reflection heatmap and the R.A.I.S.E. manifesto</li><li>Private to you, with export and restore</li>' : '<li>3つのフェーズ：基盤、企業、変革</li><li>振り返りのヒートマップとR.A.I.S.E.マニフェスト</li><li>完全に個人用。エクスポートと復元に対応</li>'}</ul>
    <div class="cta"><a class="btn bw" href="${DIARY}">${en ? 'Open the diary' : 'ダイアリーを開く（英語）'}</a><a class="btn bo" href="${b}tools/diary.html">${en ? 'How it works' : '詳しく見る'}</a></div>
  </div>
  <ol class="dweeks" aria-label="${en ? 'The twelve weekly themes' : '12週のテーマ'}">${tiles}</ol>
</div></section>`;
}

// ---------- chrome ----------
const NAV = [['experience/index.html', 'Experience'], ['ventures/index.html', 'Ventures'], ['education/index.html', 'Education'], ['credentials.html', 'Credentials'], ['insights.html', 'Insights']];

function head(b, { title, desc, canon }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${LIVE}/en${canon}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${LIVE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<script src="${b}assets/theme.js"></script>
<link rel="stylesheet" href="${b}assets/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>`;
}

function header(b, current) {
  // Credentials sits under Education in the top bar (still in the footer)
  const cur = current === 'credentials.html' ? 'education/index.html' : current;
  const links = NAV.filter(([h]) => h !== 'credentials.html' && h !== 'insights.html').map(([h, t]) => `      <a href="${b}${h}"${h === cur ? ' aria-current="page"' : ''}>${t}</a>`).join('\n');
  const onIns = current === 'insights.html';
  return `<header>
  <div class="wrap">
    <a class="brand" href="${b}index.html" aria-label="Rajkumar Rajagobalan, home"><span class="mark" aria-hidden="true">RR</span>Rajkumar Rajagobalan <span class="badge">Stanford GSB alum</span></a>
    <button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">
${links}
      ${navDropdowns('en', b, onIns, current === 'tools')}
      <a class="lang" href="${b}ja/index.html" hreflang="ja" lang="ja">日本語</a>
      <a class="btn p" href="#contact">Start a conversation</a>
    </nav>
    <button id="theme" class="theme" type="button" aria-label="Switch theme"><svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg></button>
  </div>
</header>`;
}

// Insights and Tools dropdowns, shared by generated pages and both home pages
function navDropdowns(lang, b, onIns = false, onAtlas = false) {
  const en = lang === 'en';
  const list = ART.arts.filter(a => en || a.ja);
  const art = list.map(a => `<a href="${b}${en ? '' : 'ja/'}insights/${a.slug}.html"><b>${esc(en ? a.title_en.split(':')[0] : a.title_ja.split('：')[0])}</b><small>${esc(en ? a.section_en : a.section_ja)}</small></a>`).join('');
  const tl = [[`${b}tools/atlas.html`, 'Atlas', en ? 'The framework and the app' : 'フレームワークとアプリ'], [ATLAS_APP, en ? 'Open the Atlas app ↗' : 'Atlasアプリを開く ↗', 'atlas.rajagobalan.com'], [`${b}tools/reference-guide.html`, 'Enterprise AI Reference Guide', en ? 'The long-form manual' : '解説書（英語）']]
    .map(([h, t, d]) => `<a href="${h}"${h === ATLAS_APP ? ' target="_blank" rel="noopener"' : ''}><b>${esc(t)}</b><small>${esc(d)}</small></a>`).join('');
  const insHref = en ? `${b}insights.html` : `${b}ja/index.html#insights`;
  const toolHref = `${b}tools/atlas.html`;
  const bk = `<a href="${BOOK.url}"><b>${BOOK.title}</b><small>${en ? 'Book · new' : '書籍 · 新刊（英語）'}</small></a>`;
  const dy = `<a href="${b}tools/diary.html"><b>AI Leadership Diary</b><small>${en ? 'App · 12-week reflection' : 'アプリ · 12週間の振り返り'}</small></a>`;
  return `<div class="dd"><a class="ddt" href="${insHref}"${onIns ? ' aria-current="page"' : ''}>${en ? 'Insights' : '知見'}</a><div class="ddm">${bk}${dy}${art}<a class="ddall" href="${insHref}">${en ? 'All insights' : '知見の一覧へ'}</a></div></div>
      <div class="dd"><a class="ddt" href="${toolHref}"${onAtlas ? ' aria-current="page"' : ''}>Atlas</a><div class="ddm">${tl}</div></div>`;
}

function footer(b, extra = '') {
  return `<section class="contact" id="contact">
  <div class="wrap">
    <div>
      <h2>Planning an AI programme in Japan or APAC?</h2>
      <p>I'm always open to conversations about deploying AI in the enterprise, healthcare innovation, or building what comes next. Email or LinkedIn is the quickest way to reach me.</p>
    </div>
    <div class="box">
      <small>Email</small>
      <span class="addr">${EMAIL}</span>
      <div class="cta">
        <a class="btn p" href="mailto:${EMAIL}?subject=Hello%20Raj">Send an email</a>
        <a class="btn s" href="${LINKEDIN}">LinkedIn</a>
        <button class="btn s" id="copy" type="button" style="background:none;cursor:pointer;font:600 15.5px Inter,sans-serif">Copy address</button>
      </div>
      <small>Singapore · Japan · English and 日本語</small>
    </div>
  </div>
</section>
<footer>
  <div class="wrap">
    <span>© 2026 Rajkumar Rajagobalan</span>
    <nav aria-label="Footer">
${NAV.map(([h, t]) => `      <a href="${b}${h}">${t}</a>`).join('\n')}
      <a href="${b}agents.html">Enterprise AI agents</a>
      <a href="${b}ai-fluency.html">AI fluency</a>
      <a href="${LIVE}/diary">AI Leadership Diary</a>
      <a href="${LINKEDIN}">LinkedIn</a>
      <a href="${b}ja/index.html" lang="ja">日本語</a>
    </nav>
  </div>
</footer>
<script>
{
  const m = document.getElementById('menu'), n = document.getElementById('nav');
  m.addEventListener('click', () => { const o = n.classList.toggle('open'); m.setAttribute('aria-expanded', o); });
  n.addEventListener('click', e => { if (e.target.closest('a')) { n.classList.remove('open'); m.setAttribute('aria-expanded', false); } });
  const c = document.getElementById('copy');
  c.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('${EMAIL}'); c.textContent = 'Copied'; }
    catch (e) { c.textContent = '${EMAIL}'; }
    setTimeout(() => { c.textContent = 'Copy address'; }, 2000);
  });
}
</script>
${extra}
</body>
</html>
`;
}

function phead(b, crumbs, title, { sub, meta = [], fig }) {
  const cr = crumbs.map(([h, t]) => h ? `<a href="${b}${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<span aria-hidden="true">/</span>');
  return `<div class="phead">
  ${BRIDGE}
  <div class="wrap">
    <div>
      <nav class="crumb" aria-label="Breadcrumb">${cr}</nav>
      <h1>${esc(title)}</h1>
      ${sub ? `<p class="sub">${esc(sub)}</p>` : ''}
      ${meta.length ? `<p class="meta">${meta.map(esc).join(' · ')}</p>` : ''}
    </div>
    ${fig ? `<div class="kfig"><b>${esc(fig[0])}</b><span>${esc(fig[1])}</span></div>` : '<div></div>'}
  </div>
</div>`;
}

const page = (b, current, meta, body, extra = '') => head(b, meta) + '\n' + header(b, current) + '\n<main id="main">\n' + body + '\n</main>\n' + footer(b, extra);

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}

function prevNext(b, dir, list, i, label) {
  const p = list[i - 1], n = list[i + 1];
  return `<nav class="pn" aria-label="More ${label}">
  ${p ? `<a class="prev" href="${b}${dir}/${p.slug}.html"><small>Previous</small><b>${esc(p.title || p.name)}</b></a>` : ''}
  ${n ? `<a class="next" href="${b}${dir}/${n.slug}.html"><small>Next</small><b>${esc(n.title || n.name)}</b></a>` : ''}
</nav>`;
}

const facts = rows => `<aside class="facts"><dl>${rows.filter(r => r[1]).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></aside>`;
const bullets = pts => pts.length ? `<ul class="bul">${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : '';
const chips = s => `<div><dt style="font-size:14px;color:var(--mute);margin-bottom:8px">Skills</dt><ul class="pillars">${s.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;

const ART = require('./articles.js')({ ROOT, page, phead, esc, write, tools, BOOK });

// ---------- experience ----------
{
  const b = '../';
  // Aagnaa is a venture, but it sits in the career timeline too (Sep 2013 – Aug 2017)
  const ag = ventures.find(v => v.slug === 'aagnaa');
  const timeline = [...experience];
  timeline.splice(timeline.findIndex(e => e.slug === 'hcl-eli-lilly-co-innovation-lab'), 0,
    { href: '../ventures/aagnaa.html', title: 'Founder & Chief Innovation Officer', org: 'Aagnaa Private Limited', loc: 'Singapore', period: 'Sep 2013 – Aug 2017', intro: 'IoT, augmented reality and retail analytics for apparel markets in Singapore and India.', fig: ag && ag.fig ? ag.fig : null });
  const rows = timeline.map(e => `      <li${e.now ? ' class="now"' : ''}>
        <span class="yr">${esc(e.period)}</span>
        <div><h3><a href="${e.href || e.slug + '.html'}">${esc(e.title)}</a></h3><div class="org">${esc(e.org)}, ${esc(e.loc)}</div><p>${esc(e.intro)}</p></div>
        ${e.fig ? `<div class="k">${esc(e.fig[0])}<small>${esc(e.fig[1])}</small></div>` : '<div></div>'}
      </li>`).join('\n');
  write('experience/index.html', page(b, 'experience/index.html', { title: 'Experience · Rajkumar Rajagobalan', desc: 'Thirty years of engineering delivery in Japan and APAC, from factory automation to leading Capgemini Engineering APAC delivery.', canon: '/experience' },
    phead(b, [['index.html', 'Home'], [null, 'Experience']], 'Thirty years of delivery', { sub: 'From factory automation in Japan to running APAC engineering delivery, with healthcare and manufacturing clients throughout.', fig: ['30 years', 'in Japan, Singapore and the wider APAC region'] }) +
    `\n<section><div class="wrap"><ol class="tl">\n${rows}\n</ol></div></section>`));
  experience.forEach((e, i) => {
    write(`experience/${e.slug}.html`, page(b, 'experience/index.html', { title: `${e.title} · ${e.org} · Rajkumar Rajagobalan`, desc: e.intro, canon: `/experience/${e.slug}` },
      phead(b, [['index.html', 'Home'], ['experience/index.html', 'Experience'], [null, e.org]], e.title, { meta: [`${e.org}, ${e.loc}`, e.period], fig: e.fig }) +
      `\n<section><div class="wrap"><div class="detail">
  <div>
    <p class="intro">${esc(e.intro)}</p>
    ${e.points.length ? '<h2>What I did</h2>' : ''}
    ${bullets(e.points)}
  </div>
  ${facts([['Organisation', e.org], ['Period', e.period], ['Location', e.place]]).replace('</dl>', '</dl>' + chips(e.skills))}
</div>
${prevNext(b, 'experience', experience, i, 'experience')}
</div></section>`));
  });
}

// ---------- ventures ----------
{
  const b = '../';
  const cards = ventures.map(v => `<a class="card" href="${v.slug}.html">
  <span class="tag">${v.now ? 'Current' : 'Earlier'} · ${esc(v.role)} · ${esc(v.period)}</span>
  <h3>${esc(v.name)}</h3>
  <p>${esc(v.tagline)}</p>
  <span class="more">Read about ${esc(v.name)}</span>
</a>`).join('\n');
  write('ventures/index.html', page(b, 'ventures/index.html', { title: 'Ventures · Rajkumar Rajagobalan', desc: 'Innuir, Nuvear and Aagnaa: ventures in health AI and IoT retail founded by Rajkumar Rajagobalan.', canon: '/ventures' },
    phead(b, [['index.html', 'Home'], [null, 'Ventures']], 'Ventures I have founded', { sub: 'Two current ventures in health AI, and an earlier one in IoT and augmented-reality retail.', fig: ['3', 'ventures founded in Singapore since 2013'] }) +
    `\n<section><div class="wrap"><div class="grid3">\n${cards}\n</div></div></section>` +
    `\n<section class="alt" id="labs"><div class="wrap"><div class="head"><h2>Labs</h2><p>Smaller apps I build and test in the open, before they become anything bigger.</p></div><div class="grid3">
<article class="card"><span class="tag">MVP · private pilot</span><h3>Healthy</h3><p>A daily tracker for mindful lifestyle change: your own dashboard of medicines, targets and daily habits. Private by default, by invitation during the pilot, and tracking only, not medical advice.</p><a class="more" href="${LIVE}/healthy" target="_blank" rel="noopener">Open Healthy</a></article>
</div></div></section>`));
  ventures.forEach((v, i) => {
    write(`ventures/${v.slug}.html`, page(b, 'ventures/index.html', { title: `${v.name} · Rajkumar Rajagobalan`, desc: v.intro, canon: `/ventures/${v.slug}` },
      phead(b, [['index.html', 'Home'], ['ventures/index.html', 'Ventures'], [null, v.name]], v.name, { sub: v.tagline, meta: [v.role, v.period, v.place], fig: v.fig }) +
      `\n<section><div class="wrap"><div class="detail">
  <div>
    <p class="intro">${esc(v.intro)}</p>
    <h2>My role</h2>
    ${bullets(v.points)}
    ${v.quote ? `<section id="approach" style="padding:40px 0 0"><div class="approach" style="display:block"><blockquote>${esc(v.quote)}</blockquote></div></section>` : ''}
  </div>
  ${facts([['Venture', v.name], ['Role', v.role], ['Period', v.period], ['Based in', v.place]])}
</div>
${prevNext(b, 'ventures', ventures, i, 'ventures')}
</div></section>`));
  });
}

// ---------- education ----------
{
  const b = '../';
  const items = education.map(e => `<li><a href="${e.slug}.html"><div><b>${esc(e.name)}</b><span>${esc(e.school)}</span></div></a><time>${esc(e.period)}</time></li>`).join('\n          ');
  write('education/index.html', page(b, 'education/index.html', { title: 'Education · Rajkumar Rajagobalan', desc: 'Stanford Executive Program, MIT COO Program, MBA, and engineering degrees from Shizuoka University and Madras Institute of Technology.', canon: '/education' },
    phead(b, [['index.html', 'Home'], [null, 'Education']], 'Education', { sub: 'An engineering foundation from India and Japan, continued through executive education in the United States.', fig: ['Stanford GSB', 'Executive Program, Oct 2025 – Feb 2026'] }) +
    `\n<section><div class="wrap" style="max-width:900px"><ul class="list">\n          ${items}\n</ul>
<p style="margin-top:24px"><a class="more" style="color:var(--red);font-weight:600" href="${b}credentials.html">See certifications</a></p></div></section>`));
  education.forEach((e, i) => {
    write(`education/${e.slug}.html`, page(b, 'education/index.html', { title: `${e.name} · ${e.school} · Rajkumar Rajagobalan`, desc: e.sum, canon: `/education/${e.slug}` },
      phead(b, [['index.html', 'Home'], ['education/index.html', 'Education'], [null, e.school]], e.name, { meta: [e.school, e.period], fig: e.grade ? ['Grade A+', 'Master of Engineering'] : (e.slug === 'stanford-executive-program' ? ['GSB alum', 'Stanford Graduate School of Business, 2026'] : null) }) +
      `\n<section><div class="wrap"><div class="detail">
  <div>
    <p class="intro">${esc(e.sum)}</p>
    ${bullets(e.points)}
  </div>
  ${facts([['Programme', e.name], ['Institution', e.school], ['Period', e.period], ['Grade', e.grade]])}
</div>
${prevNext(b, 'education', education, i, 'education')}
</div></section>`));
  });
}

// ---------- credentials ----------
{
  const b = '';
  const items = certs.map(c => `<li><div><b>${esc(c[0])}</b><span>${esc(c[1])} · ${esc(c[3])}</span></div><time>${esc(c[2])}</time></li>`).join('\n  ');
  write('credentials.html', page(b, 'credentials.html', { title: 'Credentials · Rajkumar Rajagobalan', desc: 'Certifications in executive leadership, generative AI, applied AI, IoT, blockchain and data science.', canon: '/credentials' },
    phead(b, [['index.html', 'Home'], [null, 'Credentials']], 'Credentials and certifications', { sub: 'Executive leadership, generative AI, applied AI, IoT, blockchain and data science. Newest first.', fig: [String(certs.length), 'certifications, from Stanford GSB, MIT and AWS'] }) +
    `\n<section><div class="wrap" style="max-width:900px"><ul class="list">\n  ${items}\n</ul></div></section>`));
}

// ---------- insights ----------
ART.build();
const articles = ART.arts;
{
  const b = '';
  const grid = '<div class="grid3 g2">';
  const card = a => `<article class="card art-card"><span class="tag">${esc(a.section_en)} · ${a.minEn} min</span><h3>${esc(a.title_en)}</h3><p>${esc(a.summary_en)}</p><a class="more" href="insights/${a.slug}.html">Read the article</a></article>`;
  const cards = tools.map(t => `<article class="card"><span class="tag">${t[0]}</span><h3>${esc(t[1])}</h3><p>${esc(t[2])}</p><a class="more" href="${t[3]}">${t[4]}</a></article>`).join('\n');
  write('insights.html', page(b, 'insights.html', { title: 'Insights and tools · Rajkumar Rajagobalan', desc: 'Articles on running enterprise AI in delivery and operations, plus a framework, a reference guide, a command center app and a leadership diary.', canon: '/insights' },
    phead(b, [['index.html', 'Home'], [null, 'Insights']], 'Insights and tools I share', { sub: 'Lessons from real enterprise AI programmes, written up so other teams can use them: a book on using AI well, articles in English and Japanese, and Atlas.', fig: [String(articles.length + 2), 'a book, a diary app and articles, plus Atlas'] }) +
    '\n' + bookBand('en', '') + '\n' + diaryBand('en', '') +
    `\n<section><div class="wrap sdoc"><div class="smain">
<div class="head"><h2 id="articles">Articles</h2><p>Practical answers to problems I see teams hit when AI meets SAP delivery and operations.</p></div>
${grid}\n${articles.map(card).join('\n')}\n</div>
<div class="head" style="margin-top:64px"><h2 id="tools">Atlas</h2><p>My framework and app for enterprise AI transformation, with the long-form guide behind it.</p></div>
${grid}\n${cards}\n</div>
</div>
${ART.rail('en', b, '')}
</div></section>`));
  const JT = { 'tools/atlas.html': ['Atlas', 'エンタープライズAI変革のための私のフレームワークと、それを実行するアプリ。6つの柱、5段階の成熟度、ポートフォリオ・価値・ガバナンスの一元管理。', 'Atlasを見る'], 'tools/reference-guide.html': ['解説書', 'Atlasの背景にある解説書。各柱やカード、論点の考え方を詳しく説明します（英語）。', 'ガイドを読む'], 'tools/diary.html': ['振り返り', '12週間のプログラムに合わせて、毎週の学びを振り返るための個人用ダイアリー。', 'ダイアリーを開く'] };
  const homeTools = (lang, b) => `<div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">\n${tools.map(t => lang === 'en'
    ? `      <article class="card"><span class="tag">${t[0]}</span><h3>${esc(t[1])}</h3><p>${esc(t[2])}</p><a class="more" href="${b}${t[3]}">${t[4]}</a></article>`
    : `      <article class="card"><span class="tag">${JT[t[3]][0]}</span><h3>${esc(t[1])}</h3><p>${JT[t[3]][1]}</p><a class="more" href="${b}${t[3]}">${JT[t[3]][2]}</a></article>`).join('\n')}\n    </div>`;
  // short article list and nav dropdowns on both home pages
  const homeList = (lang, b) => `<div class="arts">\n<h3>${lang === 'en' ? 'Latest articles' : '最新の記事'}</h3>\n<ul>${articles.filter(a => lang === 'en' || a.ja).map(a => `<li><a href="${b}${lang === 'en' ? '' : 'ja/'}insights/${a.slug}.html">${esc(lang === 'en' ? a.title_en : a.title_ja)}</a><span>${lang === 'en' ? a.minEn + ' min' : '約' + a.minJa + '分'}</span></li>`).join('')}</ul>\n${lang === 'en' ? '<a class="more" href="insights.html">All insights</a>' : ''}</div>`;
  for (const [f, lang, b] of [['index.html', 'en', ''], ['ja/index.html', 'ja', '../']]) {
    const fp = path.join(ROOT, f);
    let s = fs.readFileSync(fp, 'utf8');
    s = s.replace(/<!-- articles:start -->[\s\S]*?<!-- articles:end -->/, `<!-- articles:start -->\n${homeList(lang, b)}\n    <!-- articles:end -->`);
    s = s.replace(/<!-- tools:start -->[\s\S]*?<!-- tools:end -->/, `<!-- tools:start -->\n${homeTools(lang, b)}\n    <!-- tools:end -->`);
    s = s.replace(/<!-- diary:start -->[\s\S]*?<!-- diary:end -->/, `<!-- diary:start -->\n${diaryBand(lang, b)}\n<!-- diary:end -->`);
    s = s.replace(/<!-- book:start -->[\s\S]*?<!-- book:end -->/, `<!-- book:start -->\n${bookBand(lang, b)}\n<!-- book:end -->`);
    s = s.replace(/<!-- navdd:start -->[\s\S]*?<!-- navdd:end -->/, `<!-- navdd:start -->${navDropdowns(lang, b)}<!-- navdd:end -->`);
    fs.writeFileSync(fp, s);
  }
}

require('./tools.js')({ page, phead, esc, write, LIVE, bullets });
require('./scorecard.js')({ ROOT, page, phead, esc, write });

console.log('built', 2 + experience.length + 1 + ventures.length + 1 + education.length + 2, 'pages');
