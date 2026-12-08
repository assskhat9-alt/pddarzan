// Writes public/scenes/data/q<ID>.json (question, options, explanation in kk/ru/en + correct index)
// for every question that has a 3D scene module public/scenes/q<ID>.js.
// Usage: node scripts/scenes-data.cjs
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'public', 'scenes');
const out = path.join(dir, 'data');
fs.mkdirSync(out, { recursive: true });
const questions = JSON.parse(fs.readFileSync(path.join(root, 'questions.json'), 'utf8'));
const byId = new Map(questions.map(q => [q.id, q]));

const strip = (s) => (s || '').replace(/\s*(Правильный ответ|Дұрыс жауап|Correct answer):[\s\S]*$/, '').trim();
const clean = (s) => (s || '').replace(/\s*\n\s*/g, ' ').trim();

let n = 0;
for (const f of fs.readdirSync(dir)) {
  const m = f.match(/^q(\d+)\.js$/);
  if (!m) continue;
  const q = byId.get(+m[1]);
  if (!q) continue;
  const data = { id: q.id, correctIndex: q.correct_index };
  for (const l of ['kk', 'ru', 'en']) {
    data[l] = { question: clean(q[l].question), options: q[l].options.map(clean), explanation: strip(q[l].explanation) };
  }
  fs.writeFileSync(path.join(out, `q${q.id}.json`), JSON.stringify(data, null, 1));
  n++;
}
console.log('scene data files:', n);
