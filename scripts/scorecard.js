// Running scorecards: enterprise AI agents and people trained in AI fluency.
// All numbers come from data/scorecard.json. Update that file, then run: node scripts/build.js
//
// agents[]:   name, objective, client, role ("build" = I lead the build, "advisory" = client builds, I advise),
//             status ("design", "prototype", "built", "production"), stageNote (shown in the register), approved
// training[]: org, programme, level, from (YYYY-MM), to (YYYY-MM), hours, people, audience, topics,
//             split ({"Engineering": n, "Sales": n, "Business": n} or null while unknown)
const fs = require('fs');
const path = require('path');

module.exports = function ({ ROOT, page, phead, esc, write }) {
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/scorecard.json'), 'utf8'));
  const STAGES = [
    ['design', 'Concept or design', '構想・設計', 'Approved and being designed.'],
    ['prototype', 'Working prototype', 'プロトタイプ', 'Running end to end and shown to the business.'],
    ['built', 'Built', '構築済み', 'Built and working on real data.'],
    ['production', 'In production', '本番稼働', 'Part of everyday work, with owners and guardrails.'],
  ];
  const n = st => D.agents.filter(a => a.status === st).length;
  const role = r => D.agents.filter(a => a.role === r).length;
  const total = D.agents.length;
  const people = D.training.reduce((s, t) => s + t.people, 0);
  const hours = D.training.reduce((s, t) => s + t.hours, 0);
  const clients = [...new Set(D.agents.map(a => a.client))];
  const LV = D.levels || [];
  const LVJ = { enterprise: '企業向け', community: 'コミュニティ', individual: '個人向け' };
  const lvl = id => { const ts = D.training.filter(t => t.level === id); return { people: ts.reduce((s, t) => s + t.people, 0), hours: ts.reduce((s, t) => s + t.hours, 0), n: ts.length }; };
  const levelRows = ja => `<ul class="levels">${LV.map(l => { const v = lvl(l.id); return `<li${v.n ? '' : ' class="off"'}><span>${ja ? LVJ[l.id] || l.name : esc(l.name)}</span>${v.n ? `<b>${v.people}</b><small>${ja ? `名 · ${v.hours}時間` : `people · ${v.hours} hours`}</small>` : `<em>${ja ? '未開始' : 'Not started yet'}</em>`}</li>`; }).join('')}</ul>`;
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mon = (iso, ja) => { const [y, m] = iso.split('-').map(Number); return ja ? `${y}年${m}月` : `${M[m - 1]} ${y}`; };
  const span = t => { const a = t.from.split('-').map(Number), b = t.to.split('-').map(Number); return a[0] === b[0] ? `${M[a[1] - 1]} – ${M[b[1] - 1]} ${b[0]}` : `${mon(t.from)} – ${mon(t.to)}`; };
  const day = (iso, ja) => { const [y, m, d] = iso.split('-').map(Number); return ja ? `${y}年${m}月${d}日` : `${d} ${M[m - 1]} ${y}`; };
  const sampleNote = ja => D.sample ? `<p class="sample">${ja ? 'サンプルの数値です。' : 'Sample figures for the preview.'}</p>` : '';
  const shown = STAGES.filter(s => n(s[0]));

  const stackBar = ja => `<div class="stack-bar" role="img" aria-label="${shown.map(s => `${n(s[0])} ${s[1].toLowerCase()}`).join(', ')}">${shown.map(s => `<i class="s-${s[0]}" style="flex:${n(s[0])}"></i>`).join('')}</div>
      <ul class="legend">${shown.map(s => `<li><i class="s-${s[0]}"></i>${ja ? s[2] : s[1]} <b>${n(s[0])}</b></li>`).join('')}</ul>`;
  const months = (() => { const all = D.training.flatMap(t => [t.from, t.to]).sort(); let [y, m] = all[0].split('-').map(Number); const [y1, m1] = all[all.length - 1].split('-').map(Number); const out = []; while (y < y1 || (y === y1 && m <= m1)) { out.push(`${y}-${String(m).padStart(2, '0')}`); if (m === 12) { y++; m = 1; } else m++; } return out; })();
  const runBar = ja => `<div class="runbar" style="grid-template-columns:repeat(${months.length},minmax(0,1fr))">${D.training.map(t => { const i = months.indexOf(t.from), j = months.indexOf(t.to); return `<div class="rb" style="grid-column:${i + 1}/${j + 2}"><b>${t.hours} ${ja ? '時間' : 'hours'}</b> · ${t.people} ${ja ? '名' : esc(t.audience)}</div>`; }).join('')}${months.map(m => `<small>${ja ? Number(m.slice(5)) + '月' : M[Number(m.slice(5)) - 1]}</small>`).join('')}</div>`;

  function band(ja) {
    const pre = ja ? '../' : '';
    return `<section id="impact" class="impact">
  <div class="wrap">
    <div class="head">
      <h2>${ja ? 'これまでの成果' : 'Impact so far'}</h2>
      <p>${ja ? `エンタープライズAIエージェントと、AIフルーエンシー研修の実績。${day(D.asOf, true)}時点。` : `Enterprise AI agents and AI fluency training, as of ${day(D.asOf)}.`}</p>
    </div>
    ${sampleNote(ja)}
    <div class="scores">
      <a class="score" href="${pre}agents.html">
        <span class="tag">${ja ? 'エンタープライズAIエージェント' : 'Enterprise AI agents'}</span>
        <div class="big"><div><b>${total}</b><span>${ja ? 'エージェント' : 'enterprise agents'}</span></div><div><b>${role('build')}</b><span>${ja ? '構築を主導' : 'I lead the build'}</span></div><div><b>${role('advisory')}</b><span>${ja ? 'アドバイザリー' : 'I advise on'}</span></div></div>
        ${stackBar(ja)}
        <span class="more">${ja ? 'エージェントの詳細（英語）' : 'See the agents'}</span>
      </a>
      <a class="score" href="${pre}ai-fluency.html">
        <span class="tag">${ja ? 'AIフルーエンシー研修' : 'AI fluency skill-up'}</span>
        <div class="big"><div><b>${people}</b><span>${ja ? '名が受講' : esc(D.training[0].audience) + ' trained'}</span></div><div><b>${hours}</b><span>${ja ? '時間の研修' : 'hours of training'}</span></div></div>
        ${levelRows(ja)}
        <span class="more">${ja ? '研修の詳細（英語）' : 'See the programme'}</span>
      </a>
    </div>
  </div>
</section>`;
  }

  // ---------- agents page ----------
  const statusChip = (st, note) => `<span class="st s-${st}">${esc(note || STAGES.find(s => s[0] === st)[1])}</span>`;
  const roleText = r => r === 'build' ? 'I lead the build' : 'Built by the client, I advise';
  const order = { production: 0, built: 1, prototype: 2, design: 3 };
  const agents = [...D.agents].sort((a, b) => (a.role === b.role ? 0 : a.role === 'build' ? -1 : 1) || order[a.status] - order[b.status]);
  write('agents.html', page('', null, { title: 'Enterprise AI agents · Rajkumar Rajagobalan', desc: `${total} enterprise AI agents: ${role('build')} in build under my lead and ${role('advisory')} built by clients with my advice.`, canon: '/agents' },
    phead('', [['index.html', 'Home'], [null, 'Enterprise AI agents']], 'Enterprise AI agents', { sub: 'Agents I build with SAP partners in Japan, and agents I advise on, from management approval to production.', meta: [`As of ${day(D.asOf)}`, 'SAP partners in Japan'], fig: [String(total), `enterprise agents: ${role('build')} I lead, ${role('advisory')} I advise on`] }) + `
<section>
  <div class="wrap">
    ${sampleNote(false)}
    <div class="head"><h2>From approval to production</h2><p>An agent enters the count once client management approves it. The ${role('build')} I lead were approved by management at an SAP partner in Japan.</p></div>
    <ol class="pipe p4">${STAGES.map(s => `<li class="s-${s[0]}"><b>${n(s[0])}</b><strong>${s[1]}</strong><span>${s[3]}</span></li>`).join('')}</ol>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Agent register</h2><p>Client names are kept private. ${clients.map(c => `${esc(c)}: ${D.agents.filter(a => a.client === c).length} agents`).join(' · ')}</p></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>Agent</th><th>Objective</th><th>Client</th><th>My role</th><th>Status</th></tr></thead><tbody>
    ${agents.map(a => `<tr><td><b>${esc(a.name)}</b></td><td>${a.objective ? esc(a.objective) : '<span class="tbd">Objective to be added</span>'}</td><td>${esc(a.client)}</td><td>${roleText(a.role)}</td><td>${statusChip(a.status, a.stageNote)}</td></tr>`).join('\n    ')}
    </tbody></table></div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>How I take an agent to production</h2><p>The same path as the <a href="tools/framework.html" style="color:var(--red)">Enterprise AI Transformation Framework</a>.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))">
      <article class="card"><span class="tag">1 · Value</span><h3>Pick work that moves P&amp;L</h3><p>Start from a delivery step with a measurable cost or cycle time, and get management approval on the value case.</p></article>
      <article class="card"><span class="tag">2 · Build</span><h3>Build with the team</h3><p>Prototype on SAP BTP and Claude with the consultants who will use it, on their real data.</p></article>
      <article class="card"><span class="tag">3 · Shadow</span><h3>Prove it in shadow mode</h3><p>Run the agent next to the human process and compare accuracy, speed and quality before anyone relies on it.</p></article>
      <article class="card"><span class="tag">4 · Run</span><h3>Run with guardrails</h3><p>Named owners, a human approval step where it matters, and deterministic checks on prices and data.</p></article>
    </div>
  </div>
</section>`));

  // ---------- AI fluency page ----------
  const t0 = D.training[0];
  const Aud = t0.audience[0].toUpperCase() + t0.audience.slice(1);
  write('ai-fluency.html', page('', null, { title: 'AI fluency skill-up · Rajkumar Rajagobalan', desc: `${people} ${t0.audience} trained in AI fluency over ${hours} hours.`, canon: '/ai-fluency' },
    phead('', [['index.html', 'Home'], [null, 'AI fluency skill-up']], 'AI fluency skill-up', { sub: 'Hands-on AI enablement that takes consultants and engineers from first use of AI to AI-assisted delivery on real client work.', meta: [`As of ${day(D.asOf)}`], fig: [String(people), `${t0.audience} trained over ${hours} hours`] }) + `
<section>
  <div class="wrap">
    ${sampleNote(false)}
    <div class="head"><h2>Training so far</h2><p>Hours are hours of training delivered. People are unique participants.</p></div>
    <div class="kpis" style="margin-top:0"><div><b>${people}</b><span>${esc(Aud)} trained</span></div><div><b>${hours}</b><span>Hours of training</span></div><div><b>${months.length}</b><span>Months, ${esc(span(t0))}</span></div></div>
    <div class="pane" style="margin-top:20px">${runBar(false)}</div>
    ${t0.topics ? `<p class="intro" style="margin-top:24px;font-size:18px">${esc(t0.topics)}</p>` : ''}
    <h3 style="margin:28px 0 12px">Who took part</h3>
    ${t0.split ? `<ul class="hbars">${Object.entries(t0.split).map(([k, v]) => `<li><span>${esc(k)}</span><i style="width:${Math.round(v / t0.people * 100)}%"></i><b>${v}</b></li>`).join('')}</ul>` : `<p class="tbd">Split by engineering, sales and business teams to be added.</p>`}
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>Three levels of training</h2><p>Training is tracked separately for enterprises, communities and individuals.</p></div>
    <div class="grid3">${LV.map(l => { const v = lvl(l.id); return `<article class="card${v.n ? '' : ' off'}"><span class="tag">${v.n ? 'Active' : 'Not started yet'}</span><h3>${esc(l.name)}</h3><p>${esc(l.desc)}</p>${v.n ? `<div class="kpis" style="margin-top:4px"><div><b>${v.people}</b><span>People</span></div><div><b>${v.hours}</b><span>Hours</span></div></div>` : ''}</article>`; }).join('')}</div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>From first use to AI-assisted delivery</h2><p>The programme is built around the team's own client work, not generic exercises.</p></div>
    <ol class="pipe">
      <li class="s-in-build"><b>1</b><strong>First use</strong><span>Using AI safely and well in everyday consulting and engineering work.</span></li>
      <li class="s-built"><b>2</b><strong>AI-assisted delivery</strong><span>Applying AI to real delivery tasks on live client work, with review built in.</span></li>
      <li class="s-production"><b>3</b><strong>Building agents</strong><span>Turning repeatable work into agents on SAP BTP and Claude.</span></li>
    </ol>
  </div>
</section>
<section>
  <div class="wrap" style="max-width:980px">
    <div class="head"><h2>Engagements</h2><p>Client names are kept private.</p></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>Level</th><th>Organisation</th><th>Programme</th><th>Period</th><th class="n">Hours</th><th class="n">People</th></tr></thead><tbody>
    ${D.training.map(t => `<tr><td>${esc((LV.find(l => l.id === t.level) || {}).name || '')}</td><td>${esc(t.org)}</td><td>${esc(t.programme)}</td><td>${esc(span(t))}</td><td class="n">${t.hours}</td><td class="n">${t.people}</td></tr>`).join('\n    ')}
    </tbody></table></div>
  </div>
</section>`));

  for (const [file, ja] of [['index.html', false], ['ja/index.html', true]]) {
    const f = path.join(ROOT, file);
    let s = fs.readFileSync(f, 'utf8');
    const re = /<!-- scorecard:start -->[\s\S]*?<!-- scorecard:end -->/;
    if (!re.test(s)) throw new Error('scorecard markers missing in ' + file);
    s = s.replace(re, '<!-- scorecard:start -->\n' + band(ja) + '\n<!-- scorecard:end -->');
    fs.writeFileSync(f, s);
  }
};
