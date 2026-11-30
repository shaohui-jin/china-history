const fs = require('fs');
const p = 'docs/EVENT-OUTLINE.md';
let t = fs.readFileSync(p, 'utf8');
const lines = t.split('\n');
const chapters = [];
let cur = null;
for (const l of lines) {
  const h = l.match(/^## (.+)$/);
  if (h && !/^(\u8986\u76d6|\u6309\u7c7b\u578b|\u4f7f\u7528|\u91cd\u8981)/.test(h[1])) { cur = { title: h[1], total: 0, done: 0, pending: 0 }; chapters.push(cur); continue; }
  if (/^## /.test(l)) cur = null;
  if (!cur) continue;
  const m = l.match(/^\| (\d+) \| (.+?) \| (.+?) \| (.+?) \| (\u2605 \u5df2\u505a|\u672a\u505a) \|$/);
  if (m) { cur.total++; if (m[5].startsWith('\u2605')) cur.done++; else cur.pending++; }
}
let ci = -1;
for (let i = 0; i < lines.length; i++) {
  const h = lines[i].match(/^## (.+)$/);
  if (h && chapters.some((c) => c.title === h[1])) { ci = chapters.findIndex((c) => c.title === h[1]); continue; }
  if (/^## /.test(lines[i])) ci = -1;
  if (ci >= 0) {
    const m = lines[i].match(/^现有 \*\*\d+ 条\*\*，本条列 \*\*(\d+) 条\*\*，待补 \*\*\d+ 条\*\*。$/);
    if (m) { const c = chapters[ci]; lines[i] = `\u73b0\u6709 **${c.done} \u6761**\uff0c\u672c\u6761\u5217 **${c.total} \u6761**\uff0c\u5f85\u8865 **${c.pending} \u6761**\u3002`; ci = -1; }
  }
}
t = lines.join('\n');
const rows = chapters.map((c) => { const name = c.title.replace(/\uff08.*?\uff09$/, '').trim(); return `| ${name} | ${c.total} | ${c.done} | ${c.pending} |`; });
const total = chapters.reduce((s,c)=>s+c.total,0), done = chapters.reduce((s,c)=>s+c.done,0), pend = chapters.reduce((s,c)=>s+c.pending,0);
const tbl = '| \u65f6\u671f | \u5927\u7eb2\u6761\u6570 | \u5df2\u505a | \u672a\u505a |\n|---|---|---|---|\n' + rows.join('\n') + `\n| **\u5408\u8ba1** | **${total}** | **${done}** | **${pend}** |`;
t = t.replace(/\| \u65f6\u671f \| \u5927\u7eb2\u6761\u6570 \| \u5df2\u505a \| \u672a\u505a \|\n(?:\|.*\n)+/, tbl + '\n');
t = t.replace(/标 \u2605 的[^\n]*/, `\u6807 \u2605 \u7684\u662f\u73b0\u5df2\u5b8c\u6210\u7684\u4e8b\u4ef6\uff08\u622a\u81f3\u6c49\u6279\u6b21\u8865\u5b8c\uff0c\u5168\u5e93 ${done} / ${total}\uff09\u3002`);
fs.writeFileSync(p, t);
console.log(total, done, pend);