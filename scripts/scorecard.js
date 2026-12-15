// Running scorecards: enterprise AI agents and people trained in AI fluency.
// All numbers come from data/scorecard.json. Update that file, then run: node scripts/build.js
const fs = require('fs');
const path = require('path');

module.exports = function ({ ROOT, page, phead, esc, write }) {
  const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/scorecard.json'), 'utf8'));
  const STAGES = [['building', 'Building', 'ビルド中'], ['pilot', 'Pilot', 'パイロット'], ['production', 'In production', '本番稼働']];
  const n = st => D.agents.filter(a => a.status === st).length;
  const built = D.agents.length;
  const live = n('production');
  const people = D.training.reduce((s, t) => s + t.people, 0);
  const sessions = D.training.length;
  const orgs = new Set(D.training.map(t => t.org)).size;
  const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mon = (iso, ja) => { const [y, m] = iso.split('-').map(Number); return ja ? `${y}年${m}月` : `${M[m - 1]} ${y}`; };
  const day = (iso, ja) => { const [y, m, d] = iso.split('-').map(Number); return ja ? `${y}年${m}月${d}日` : `${d} ${M[m - 1]} ${y}`; };

  // cumulative people by month
  const byMonth = {};
  D.training.forEach(t => { const k = t.date.slice(0, 7); byMonth[k] = (byMonth[k] || 0) + t.people; });
  let run = 0;
  const cum = Object.keys(byMonth).sort().map(k => [k, byMonth[k], (run += byMonth[k])]);

  const sampleNote = ja => D.sample ? `<p class="sample">${ja ? 'サンプルの数値です。実際の件数に置き換えてください。' : 'Sample figures for the preview. Replace with real counts before publishing.'}</p>` : '';
  const stackBar = ja => `<div class="stack-bar" role="img" aria-label="${STAGES.map(s => `${n(s[0])} ${s[1].toLowerCase()}`).join(', ')}">${STAGES.map(s => n(s[0]) ? `<i class="s-${s[0]}" style="flex:${n(s[0])}"></i>` : '').join('')}</div>
      <ul class="legend">${STAGES.map(s => `<li><i class="s-${s[0]}"></i>${ja ? s[2] : s[1]} <b>${n(s[0])}</b></li>`).join('')}</ul>`;
  const monthBars = ja => `<div class="mbars" role="img" aria-label="${ja ? '累計受講者数' : 'Cumulative people trained by month'}">${cum.map(([k, , c]) => `<div><span style="height:${Math.max(6, Math.round(c / run * 100))}%"><b>${c}</b></span><small>${esc(mon(k, ja).replace(/ \d{4}$/, ''))}</small></div>`).join('')}</div>`;

  function band(ja) {
    const pre = ja ? '../' : '';
    return `<section id="impact" class="impact">
  <div class="wrap">
    <div class="head">
      <h2>${ja ? 'これまでの成果' : 'Impact so far'}</h2>
      <p>${ja ? `エンタープライズAIエージェントの構築・展開数と、AIフルーエンシー研修の受講者数。${day(D.asOf, true)}時点。` : `Enterprise AI agents built and deployed, and people trained in AI fluency. Updated ${day(D.asOf)}.`}</p>
    </div>
    ${sampleNote(ja)}
    <div class="scores">
      <a class="score" href="${pre}agents.html">
        <span class="tag">${ja ? 'エンタープライズAIエージェント' : 'Enterprise AI agents'}</span>
        <div class="big"><div><b>${built}</b><span>${ja ? '構築' : 'built'}</span></div><div><b>${live}</b><span>${ja ? '本番稼働' : 'in production'}</span></div></div>
        ${stackBar(ja)}
        <span class="more">${ja ? 'エージェントの詳細（英語）' : 'See the agents'}</span>
      </a>
      <a class="score" href="${pre}ai-fluency.html">
        <span class="tag">${ja ? 'AIフルーエンシー研修' : 'AI fluency skill-up'}</span>
        <div class="big"><div><b>${people}</b><span>${ja ? '受講者' : 'people trained'}</span></div><div><b>${sessions}</b><span>${ja ? 'セッション' : 'sessions'}</span></div></div>
        ${monthBars(ja)}
        <span class="more">${ja ? '研修の詳細（英語）' : 'See the programme'}</span>
      </a>
    </div>
  </div>
</section>`;
  }

  // ---------- agents page ----------
  const statusChip = st => `<span class="st s-${st}">${STAGES.find(s => s[0] === st)[1]}</span>`;
  const order = { production: 0, pilot: 1, building: 2 };
  const agents = [...D.agents].sort((a, b) => order[a.status] - order[b.status] || b.since.localeCompare(a.since));
  write('agents.html', page('', null, { title: 'Enterprise AI agents · Rajkumar Rajagobalan', desc: `${built} enterprise AI agents built, ${live} in production, on SAP BTP and Claude.`, canon: '/agents' },
    phead('', [['index.html', 'Home'], [null, 'Enterprise AI agents']], 'Enterprise AI agents', { sub: 'Working agents I build with SAP partners in Japan, on SAP BTP and Claude, for estimation, migration analysis and pre-sales.', meta: [`Updated ${day(D.asOf)}`], fig: [`${live} of ${built}`, 'agents in production'] }) + `
<section>
  <div class="wrap">
    ${sampleNote(false)}
    <div class="head"><h2>From build to production</h2><p>Every agent moves through the same three stages. An agent counts as built when it runs end to end on real data.</p></div>
    <ol class="pipe">${STAGES.map((s, i) => `<li class="s-${s[0]}"><b>${n(s[0])}</b><strong>${s[1]}</strong><span>${['Built and tested on real data with the client team.', 'Used on live work, in shadow mode or with a human approving every output.', 'Part of the everyday delivery process, with owners and guardrails.'][i]}</span></li>`).join('')}</ol>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Agent register</h2><p>Client names are kept private. Newest first within each stage.</p></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>Agent</th><th>What it does</th><th>Platform</th><th>Client</th><th>Status</th><th>Since</th></tr></thead><tbody>
    ${agents.map(a => `<tr><td><b>${esc(a.name)}</b></td><td>${esc(a.does)}</td><td>${esc(a.platform)}</td><td>${esc(a.client)}</td><td>${statusChip(a.status)}</td><td>${esc(mon(a.since))}</td></tr>`).join('\n    ')}
    </tbody></table></div>
  </div>
</section>
<section>
  <div class="wrap">
    <div class="head"><h2>How I take an agent to production</h2><p>The same path as the <a href="tools/framework.html" style="color:var(--red)">Enterprise AI Transformation Framework</a>.</p></div>
    <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr))">
      <article class="card"><span class="tag">1 · Value</span><h3>Pick work that moves P&amp;L</h3><p>Start from a delivery step with a measurable cost or cycle time, such as estimation or migration analysis.</p></article>
      <article class="card"><span class="tag">2 · Build</span><h3>Build with the team</h3><p>Prototype on SAP BTP and Claude with the consultants who will use it, on their real data.</p></article>
      <article class="card"><span class="tag">3 · Shadow</span><h3>Prove it in shadow mode</h3><p>Run the agent next to the human process and compare accuracy, speed and quality before anyone relies on it.</p></article>
      <article class="card"><span class="tag">4 · Run</span><h3>Run with guardrails</h3><p>Named owners, a human approval step where it matters, and deterministic checks on prices and data.</p></article>
    </div>
  </div>
</section>`));

  // ---------- AI fluency page ----------
  const progs = {};
  D.training.forEach(t => { progs[t.programme] = progs[t.programme] || [0, 0]; progs[t.programme][0] += t.people; progs[t.programme][1]++; });
  const maxP = Math.max(...Object.values(progs).map(p => p[0]));
  write('ai-fluency.html', page('', null, { title: 'AI fluency skill-up · Rajkumar Rajagobalan', desc: `${people} people trained in AI fluency across ${sessions} sessions.`, canon: '/ai-fluency' },
    phead('', [['index.html', 'Home'], [null, 'AI fluency skill-up']], 'AI fluency skill-up', { sub: 'Hands-on programmes that take consultants from first use of AI to AI-assisted delivery on real client work.', meta: [`Updated ${day(D.asOf)}`], fig: [String(people), `people trained across ${sessions} sessions`] }) + `
<section>
  <div class="wrap">
    ${sampleNote(false)}
    <div class="head"><h2>People trained, month by month</h2><p>Running total of attendees. A person who joins two programmes counts twice.</p></div>
    <div class="edu">
      <div class="pane tall">${monthBars(false)}</div>
      <div>
        <div class="kpis" style="margin-top:0"><div><b>${people}</b><span>People trained</span></div><div><b>${sessions}</b><span>Sessions</span></div><div><b>${orgs}</b><span>${orgs === 1 ? 'Organisation' : 'Organisations'}</span></div></div>
        <h3 style="margin:24px 0 12px">By programme</h3>
        <ul class="hbars">${Object.entries(progs).map(([k, v]) => `<li><span>${esc(k)}</span><i style="width:${Math.round(v[0] / maxP * 100)}%"></i><b>${v[0]}</b></li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>
<section class="alt">
  <div class="wrap">
    <div class="head"><h2>Three levels of fluency</h2><p>Each programme moves people one level up, on their own client work.</p></div>
    <ol class="pipe">
      <li class="s-building"><b>1</b><strong>AI fluency foundations</strong><span>First use: safe, effective prompting and judging AI output for everyday consulting work.</span></li>
      <li class="s-pilot"><b>2</b><strong>AI-assisted delivery</strong><span>Using AI on real delivery tasks such as estimation, analysis and documentation, with review built in.</span></li>
      <li class="s-production"><b>3</b><strong>Building AI agents</strong><span>Designing and running agents on SAP BTP and Claude with the right guardrails.</span></li>
    </ol>
  </div>
</section>
<section>
  <div class="wrap" style="max-width:980px">
    <div class="head"><h2>Session log</h2><p>Newest first. Organisation names are kept private.</p></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>Date</th><th>Programme</th><th>Organisation</th><th class="n">People</th></tr></thead><tbody>
    ${[...D.training].sort((a, b) => b.date.localeCompare(a.date)).map(t => `<tr><td>${esc(day(t.date))}</td><td>${esc(t.programme)}</td><td>${esc(t.org)}</td><td class="n">${t.people}</td></tr>`).join('\n    ')}
    </tbody></table></div>
  </div>
</section>`));

  // ---------- inject the band into both home pages ----------
  for (const [file, ja] of [['index.html', false], ['ja/index.html', true]]) {
    const f = path.join(ROOT, file);
    let s = fs.readFileSync(f, 'utf8');
    const re = /<!-- scorecard:start -->[\s\S]*?<!-- scorecard:end -->/;
    if (!re.test(s)) throw new Error('scorecard markers missing in ' + file);
    s = s.replace(re, '<!-- scorecard:start -->\n' + band(ja) + '\n<!-- scorecard:end -->');
    fs.writeFileSync(f, s);
  }
};
