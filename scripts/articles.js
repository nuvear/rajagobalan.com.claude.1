// Insight articles: content/insights/*.md (front matter, English body, "---", Japanese body).
// Writes insights/<slug>.html (EN) and ja/insights/<slug>.html (JA), and returns the list for the index.
const fs = require('fs');
const path = require('path');

module.exports = function ({ ROOT, page, phead, esc, write, tools, BOOK }) {
  const dir = path.join(ROOT, 'content', 'insights');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort();

  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/(https?:\/\/[^\s<]+[^\s<.,)])/g, '<a href="$1" rel="noopener">$1</a>');

  function md(src) {
    const out = [];
    let list = null, para = [], box = false;
    const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
    const flushL = () => { if (list) { out.push(`<${list.t}${list.t === 'ul' ? ' class="bul"' : ''}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.t}>`); list = null; } };
    const flush = () => { flushP(); flushL(); };
    for (const raw of src.split('\n')) {
      const line = raw.trimEnd();
      let m;
      if (!line.trim()) { flush(); continue; }
      if (/^# /.test(line)) { flush(); continue; } // title comes from front matter
      if ((m = line.match(/^(#{2,3}) (.+)/))) {
        flush();
        const lvl = m[1].length;
        if (lvl === 2) {
          if (box) { out.push('</div>'); box = false; }
          if (/key takeaways|重要/i.test(m[2])) { out.push('<div class="takeaways">'); box = true; }
          if (/^sources$|出典/i.test(m[2])) { out.push('<div class="src">'); box = true; }
        }
        out.push(`<h${lvl}>${inline(m[2])}</h${lvl}>`);
        continue;
      }
      if ((m = line.match(/^\s*[-*] (.+)/))) { flushP(); if (!list || list.t !== 'ul') { flushL(); list = { t: 'ul', items: [] }; } list.items.push(m[1]); continue; }
      if ((m = line.match(/^\s*\d+\. (.+)/))) { flushP(); if (!list || list.t !== 'ol') { flushL(); list = { t: 'ol', items: [] }; } list.items.push(m[1]); continue; }
      if (list && /^\s{2,}\S/.test(raw)) { list.items[list.items.length - 1] += ' ' + line.trim(); continue; }
      flushL();
      para.push(line.trim());
    }
    flush();
    if (box) out.push('</div>');
    return out.join('\n');
  }

  const arts = files.map(f => {
    const text = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '');
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    const meta = {};
    for (const l of fm[1].split('\n')) {
      const m = l.match(/^(\w+):\s*(.*)$/);
      if (!m) continue;
      let v = m[2].trim();
      if (v.startsWith('[')) v = v.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean);
      else if (v.startsWith('"')) v = JSON.parse(v);
      meta[m[1]] = v;
    }
    const body = text.slice(fm[0].length);
    const parts = body.split(/\n---\n/).map(s => s.trim()).filter(Boolean);
    // drop the opening paragraph when it repeats the summary shown in the page head
    const noLede = (t, sum) => t.replace(/^(# [^\n]*\n+)([^\n#][^\n]*)\n/, (m, h, p1) => p1.trim() === (sum || '').trim() ? h : m);
    const jaRaw = parts.find(p => /^# .*[぀-ヿ一-鿿]/.test(p));
    const en = noLede(parts[0], meta.summary_en), ja = jaRaw && noLede(jaRaw, meta.summary_ja);
    const words = en.split(/\s+/).length;
    const jaChars = (ja || '').replace(/\s/g, '').length;
    return { ...meta, en, ja, minEn: Math.max(1, Math.round(words / 220)), minJa: Math.max(1, Math.round(jaChars / 500)) };
  });

  const jaFont = h => h.replace('family=Inter:wght@400;500;600&', 'family=Inter:wght@400;500;600&family=Noto+Sans+JP:wght@400;500;700&');

  // section sidebar: articles grouped by topic, then tools
  const groupsOf = lang => {
    const g = new Map();
    for (const a of arts) {
      if (lang === 'ja' && !a.ja) continue;
      const k = lang === 'en' ? a.section_en : a.section_ja;
      if (!g.has(k)) g.set(k, []);
      g.get(k).push(a);
    }
    return g;
  };
  const rail = (lang, b, current) => {
    const en = lang === 'en';
    const groups = [...groupsOf(lang)].map(([k, list]) => `<h4>${esc(k)}</h4><ul>${list.map(a => `<li><a href="${b}${en ? '' : 'ja/'}insights/${a.slug}.html"${a.slug === current ? ' aria-current="page"' : ''}>${esc(en ? a.title_en.split(':')[0] : a.title_ja.split('：')[0])}</a></li>`).join('')}</ul>`).join('');
    const tl = `<h4>Atlas</h4><ul>${tools.map(t => `<li><a href="${b}${t[3]}"${t[3] === current ? ' aria-current="page"' : ''}>${esc(t[1])}</a></li>`).join('')}</ul>`;
    const all = en ? `<a class="more" href="${b}insights.html">All insights</a>` : `<a class="more" href="${b}ja/index.html#insights">知見の一覧へ</a>`;
    const bk = `<p class="srh">${en ? 'Book and diary' : '書籍とダイアリー'}</p><ul><li><a href="${BOOK.url}">${BOOK.title}${en ? '' : '（英語）'}</a></li><li><a href="${b}tools/diary.html">AI Leadership Diary</a></li></ul>`;
    return `<aside class="srail"><nav aria-label="${en ? 'Insights section' : '知見'}">${bk}<p class="srh" style="margin-top:22px">${en ? 'Articles' : '記事'}</p>${groups}${tl}${all}</nav></aside>`;
  };

  const build = () => arts.forEach((a, i) => {
    const prev = arts[i - 1], next = arts[i + 1];
    const tags = `<ul class="pillars">${a.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

    // English
    {
      const b = '../';
      const pn = `<nav class="pn" aria-label="More insights">${prev ? `<a class="prev" href="${prev.slug}.html"><small>Previous</small><b>${esc(prev.title_en)}</b></a>` : ''}${next ? `<a class="next" href="${next.slug}.html"><small>Next</small><b>${esc(next.title_en)}</b></a>` : ''}</nav>`;
      write(`insights/${a.slug}.html`, page(b, 'insights.html', { title: `${a.title_en} · Rajkumar Rajagobalan`, desc: a.summary_en, canon: `/insights/${a.slug}` },
        phead(b, [['index.html', 'Home'], ['insights.html', 'Insights'], [null, a.section_en]], a.title_en, { sub: a.summary_en, meta: [a.section_en, `${a.minEn} min read`] }) +
        `\n<section><div class="wrap sdoc">
  <div class="smain">
  <article class="art">
${md(a.en)}
  </article>
  <div class="afoot"><div><small>Topics</small>${tags}</div>${a.ja ? `<a class="btn" href="${b}ja/insights/${a.slug}.html" lang="ja" hreflang="ja">日本語で読む</a>` : ''}</div>
  ${pn}
  </div>
  ${rail('en', b, a.slug)}
</div></section>`));
    }

    // Japanese
    if (a.ja) {
      const b = '../../';
      const pn = `<nav class="pn" aria-label="その他の記事">${prev && prev.ja ? `<a class="prev" href="${prev.slug}.html"><small>前の記事</small><b>${esc(prev.title_ja)}</b></a>` : ''}${next && next.ja ? `<a class="next" href="${next.slug}.html"><small>次の記事</small><b>${esc(next.title_ja)}</b></a>` : ''}</nav>`;
      let html = page(b, 'insights.html', { title: `${a.title_ja} · Rajkumar Rajagobalan`, desc: a.summary_ja, canon: `/insights/${a.slug}` },
        phead(b, [['ja/index.html', 'ホーム'], ['ja/index.html#insights', '知見'], [null, a.section_ja]], a.title_ja, { sub: a.summary_ja, meta: [a.section_ja, `約${a.minJa}分`] }).replace('<div class="phead">', '<div class="phead" lang="ja">') +
        `\n<section lang="ja"><div class="wrap sdoc">
  <div class="smain">
  <article class="art">
${md(a.ja)}
  </article>
  <div class="afoot"><div><small>トピック</small>${tags}</div><a class="btn" href="${b}insights/${a.slug}.html" lang="en" hreflang="en">Read in English</a></div>
  ${pn}
  </div>
  ${rail('ja', b, a.slug)}
</div></section>`);
      html = jaFont(html).replace(`/en/insights/${a.slug}"`, `/ja/insights/${a.slug}"`);
      write(`ja/insights/${a.slug}.html`, html);
    }
  });

  return { arts, rail, build };
};
