// Merges hand-written, rule-based explanations into questions.json.
// Source: scripts/explain/out/*.json — arrays of { id, ru, kk, en, rule }
// Usage: node scripts/explain/merge.js [--dry]
import fs from 'fs';
import path from 'path';

const dir = path.resolve('scripts/explain/out');
const qs = JSON.parse(fs.readFileSync('questions.json', 'utf8'));
const byId = new Map(qs.map(q => [q.id, q]));
let n = 0;
const problems = [];
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
  for (const e of JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))) {
    const q = byId.get(e.id);
    if (!q) { problems.push(`${f}: unknown id ${e.id}`); continue; }
    for (const l of ['ru', 'kk', 'en']) {
      if (!e[l] || e[l].length < 60) problems.push(`${f}: #${e.id} ${l} missing/too short`);
    }
    // the closing "correct answer" sentence is always built from the question's own option text
    const label = { ru: 'Правильный ответ', kk: 'Дұрыс жауап', en: 'Correct answer' };
    for (const l of ['ru', 'kk', 'en']) {
      const body = (e[l] || '').replace(/\s*(Правильный ответ|Дұрыс жауап|Correct answer):.*$/s, '').trim();
      const opt = (q[l].options[q.correct_index] || '').replace(/\s+/g, ' ').trim().replace(/[.;]+$/, '');
      q[l].explanation = `${body} ${label[l]}: «${opt}».`;
    }
    if (e.rule) q.rule = e.rule; else delete q.rule;
    if (e.note) q.note = e.note; else delete q.note;
    n++;
  }
}
console.log(`explanations: ${n} of ${qs.length}`);
if (problems.length) { console.log(problems.join('\n')); process.exitCode = 1; }
if (!process.argv.includes('--dry') && !problems.length) {
  // the file is sometimes briefly locked on Windows (antivirus/indexer): retry a few times
  const data = JSON.stringify(qs, null, 2);
  for (let i = 0; ; i++) {
    try { fs.writeFileSync('questions.json', data); break; }
    catch (e) {
      if (i >= 10) throw e;
      const until = Date.now() + 500;
      while (Date.now() < until) { /* wait */ }
    }
  }
  console.log('questions.json updated');
}
