// Migration WordPress (export wp-json) -> src/content/posts/*.md + liste des médias
import fs from 'node:fs'; import path from 'node:path'; import TurndownService from 'turndown';
const [,, exportDir, outDir, mediaList] = process.argv;
const posts = JSON.parse(fs.readFileSync(path.join(exportDir, 'posts.json')));
const cats = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(exportDir, 'categories.json'))).map(c => [c.id, c.name]));
const tags = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(exportDir, 'tags.json'))).map(t => [t.id, t.name]));
const td = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced', bulletListMarker: '-' });
td.addRule('pre', { filter: 'pre', replacement: (_c, node) => {
  const cls = node.getAttribute('class') || ''; const m = cls.match(/brush:\s*(\w+)/);
  const lang = m ? m[1] : ''; const code = node.textContent.replace(/\n+$/, '');
  return `\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`; } });
td.keep(['iframe']);
const media = new Set();
const fixUrl = u => {
  const m = u.match(/^https?:\/\/(?:www\.)?alphablog\.org\/wp-content\/(.+)$/); if (!m) return u;
  let p = m[1].replace(/^plugins\.\.\/\.\.\//, '').replace(/^plugins\/\.\.\/\.\.\//, '');
  if (!p.startsWith('uploads/')) p = 'uploads/' + p.replace(/^.*?uploads\//, '');
  media.add(u + '\t' + p); return '/wp-content/' + p; };
const isFr = t => { const w = t.toLowerCase().match(/\b[a-zàâéèêîôûç']+\b/g) || [];
  const fr = w.filter(x => ['le','la','les','des','est','une','pour','dans','avec','sur','nous','vous'].includes(x)).length;
  const en = w.filter(x => ['the','is','and','to','with','for','this','that','you','are','we'].includes(x)).length; return fr > en; };
const dec = s => s.replace(/&#8211;/g,'–').replace(/&#8230;/g,'…').replace(/&rsquo;|&#8217;/g,'’').replace(/&#038;|&amp;/g,'&').replace(/&#8220;|&#8221;/g,'"').replace(/&nbsp;/g,' ').replace(/<[^>]+>/g,'').trim();
fs.mkdirSync(outDir, { recursive: true }); let n = 0;
for (const p of posts) {
  if (p.date < '2010') continue;
  let html = p.content.rendered.replace(/(src|href)="([^"]+)"/g, (_a, k, u) => `${k}="${fixUrl(u)}"`)
    .replace(/\s(srcset|sizes)="[^"]*"/g, '');
  const body = td.turndown(html).replace(/\n{3,}/g, '\n\n');
  const text = dec(p.content.rendered);
  const fm = { title: dec(p.title.rendered), date: p.date.slice(0, 10), lang: isFr(text) ? 'fr' : 'en',
    description: dec(p.excerpt.rendered).replace(/\s+/g, ' ').slice(0, 200),
    categories: p.categories.map(c => cats[c]).filter(c => c && !/^(Uncategorized|Non classé)$/.test(c)),
    tags: p.tags.map(t => tags[t]).filter(Boolean) };
  const yaml = Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n');
  fs.writeFileSync(path.join(outDir, p.slug + '.md'), `---\n${yaml}\n---\n\n${body}\n`); n++;
}
fs.writeFileSync(mediaList, [...media].join('\n') + '\n');
console.log(n, 'articles,', media.size, 'médias');
