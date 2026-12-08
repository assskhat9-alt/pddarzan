import fs from 'fs';

const files = ['public/index.html', 'public/app.js', 'public/style.css'];
files.forEach(f => {
  if (!fs.existsSync(f)) return;
  const c = fs.readFileSync(f, 'utf8');
  const lines = c.split('\n');
  lines.forEach((l, idx) => {
    if (l.includes('images/') || l.includes('.jpg') || l.includes('.png') || l.includes('brand')) {
      console.log(`${f}:${idx + 1} -> ${l.trim().slice(0, 120)}`);
    }
  });
});

console.log('\n--- Brand images metadata ---');
const brandDir = 'public/images/brand';
if (fs.existsSync(brandDir)) {
  fs.readdirSync(brandDir).forEach(file => {
    const stat = fs.statSync(`${brandDir}/${file}`);
    console.log(`${file}: ${stat.size} bytes`);
  });
}
