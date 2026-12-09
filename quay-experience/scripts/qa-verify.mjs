import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd());
const requiredFiles = [
  'dist/index.html',
  'public/favicon.png',
  'public/apple-touch-icon.png',
  'public/images/products/original-oolong-matcha.png',
  'public/images/products/lai-cloud-transparent.png',
  'public/images/products/peace-matcha-cutout.png',
  'public/images/products/quay-matcha-cutout.png',
  'src/data/cinematicProducts.ts',
  'qa-browser-report.json',
];

console.log('QUẨY MATCHA // PRODUCTION QA');

for (const file of requiredFiles) {
  const fullPath = path.join(root, file);
  if (!fs.existsSync(fullPath)) throw new Error(`Missing required file: ${file}`);
  if (fs.statSync(fullPath).size === 0) throw new Error(`Empty required file: ${file}`);
  console.log(`[PASS] ${file}`);
}

const distAssets = fs.readdirSync(path.join(root, 'dist', 'assets'));
const jsFiles = distAssets.filter((file) => file.endsWith('.js'));
const cssFiles = distAssets.filter((file) => file.endsWith('.css'));
const bundleText = jsFiles
  .map((file) => fs.readFileSync(path.join(root, 'dist', 'assets', file), 'utf8'))
  .join('\n');
const cssText = cssFiles
  .map((file) => fs.readFileSync(path.join(root, 'dist', 'assets', file), 'utf8'))
  .join('\n');

for (const token of [
  'Original Oolong Matcha',
  'Lai Cloud',
  'Peace Matcha',
  'QUẨY Matcha',
  'Pure. Smooth. Timeless.',
  'Sip Into Your Soft Era.',
  'Bold Flavour. Unforgettable Energy.',
]) {
  if (!bundleText.includes(token)) throw new Error(`Missing production content token: ${token}`);
  console.log(`[PASS] content: ${token}`);
}

for (const colour of ['#1600ff', '#080808', '#0800b8', '#4385ff', '#f5f5f7', '#c5d6ff']) {
  if (!cssText.toLowerCase().includes(colour)) throw new Error(`Missing design token: ${colour}`);
  console.log(`[PASS] design token: ${colour}`);
}

const productSource = fs.readFileSync(path.join(root, 'src', 'data', 'cinematicProducts.ts'), 'utf8');
if (/jackfruit|mango/i.test(productSource)) {
  throw new Error('Unverified fruit ingredient found in the verified product data.');
}

const browserReport = JSON.parse(fs.readFileSync(path.join(root, 'qa-browser-report.json'), 'utf8'));
for (const result of browserReport) {
  if (result.baseMetrics.horizontalOverflow) throw new Error(`Horizontal overflow at ${result.name}`);
  if (result.consoleErrors.length) throw new Error(`Console errors at ${result.name}`);
  if (!result.interaction.modalOpened || !result.interaction.modalClosedWithEscape) {
    throw new Error(`Modal interaction failed at ${result.name}`);
  }
  console.log(`[PASS] browser QA: ${result.name}`);
}

const mobile = browserReport.find((result) => result.name === 'mobile');
if (!mobile?.interaction.menuOpened) throw new Error('Mobile menu interaction failed.');

console.log('ALL PRODUCTION QA CHECKS PASSED.');
