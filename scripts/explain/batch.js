// Prints a compact view of a batch of questions (RU text, * = correct option) and builds a
// labelled contact sheet of their images, so explanations can be written against the real picture.
// Usage: node scripts/explain/batch.js <fromId> <toId> [sheetPath]
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const [from, to, sheet] = process.argv.slice(2);
const qs = JSON.parse(fs.readFileSync('questions.json', 'utf8')).filter(q => q.id >= +from && q.id <= +to);
const clean = s => (s || '').replace(/\s+/g, ' ').trim();
const withImg = [];
for (const q of qs) {
  const img = `public/images/q_${q.id}.png`;
  const has = fs.existsSync(img);
  if (has) withImg.push(q.id);
  console.log(`#${q.id}${has ? ' [img]' : ''} ${clean(q.ru.question)}`);
  q.ru.options.forEach((o, i) => console.log(`  ${i === q.correct_index ? '*' : ' '}${'ABCDE'[i]}) ${clean(o)}`));
}
if (sheet && withImg.length) {
  const font = 'C\\:/Windows/Fonts/arialbd.ttf';
  const args = ['-v', 'error', '-y'];
  withImg.forEach(id => args.push('-i', `public/images/q_${id}.png`));
  const cols = 4;
  const rows = Math.ceil(withImg.length / cols);
  let f = '';
  withImg.forEach((id, i) => {
    f += `[${i}]scale=480:360:force_original_aspect_ratio=decrease,pad=480:360:(ow-iw)/2:(oh-ih)/2:white,drawtext=fontfile='${font}':text='#${id}':x=8:y=8:fontsize=34:fontcolor=yellow:box=1:boxcolor=black@0.7[v${i}];`;
  });
  for (let i = withImg.length; i < rows * cols; i++) f += `color=white:s=480x360:d=1[v${i}];`;
  f += Array.from({ length: rows * cols }, (_, i) => `[v${i}]`).join('') + `xstack=inputs=${rows * cols}:layout=` +
    Array.from({ length: rows * cols }, (_, i) => `${(i % cols) * 480}_${Math.floor(i / cols) * 360}`).join('|') + '[out]';
  args.push('-filter_complex', f, '-map', '[out]', '-frames:v', '1', path.resolve(sheet));
  execFileSync('ffmpeg', args);
  console.log('sheet:', sheet, withImg.length, 'images');
}
