import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd());

const requiredFiles = [
  'dist/index.html',
  'public/favicon.png',
  'public/apple-touch-icon.png',
  'public/images/logo/quay-logo-white.png',
  'public/images/logo/quay-logo-blue.png',
  'public/images/logo/quay-logo-black.png',
  'public/images/logo/quay-logo-original.png',
  'public/images/products/quay-matcha.png',
  'public/images/products/lai-cloud.png',
  'public/images/products/peace-matcha.png',
  'public/images/products/strawberry-matcha.png',
  'public/images/products/coconut-matcha.png',
  'public/images/products/olong-matcha.png',
  'public/images/products/milk-tea-duo.png',
  'public/videos/quay-matcha-rotation.mp4',
  'public/videos/quay-matcha-rotation.webm',
  'public/videos/quay-signatures-reel.mp4',
  'public/videos/quay-signatures-reel.webm',
];

console.log('==================================================================');
console.log('QUẬY // AUTOMATED QUALITY ASSURANCE VERIFICATION SUITE');
console.log('==================================================================');

for (const f of requiredFiles) {
  const full = path.join(root, f);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required file: ${f}`);
  }
  const stat = fs.statSync(full);
  if (stat.size < 1000 && !f.endsWith('.html')) {
    throw new Error(`File suspiciously small: ${f} (${stat.size} bytes)`);
  }
  console.log(`[PASS] ASSET VERIFIED: ${f} (${(stat.size / 1024).toFixed(1)} KB)`);
}

const distAssets = fs.readdirSync(path.join(root, 'dist/assets'));
const jsBundle = distAssets.find((f) => f.startsWith('index-') && f.endsWith('.js'));
const cssBundle = distAssets.find((f) => f.startsWith('index-') && f.endsWith('.css'));

const bundleText = fs.readFileSync(path.join(root, 'dist/assets', jsBundle), 'utf8');
const cssText = fs.readFileSync(path.join(root, 'dist/assets', cssBundle), 'utf8');

const requiredTokens = [
  'quay-logo-original.png',
  'QUẬY',
  "DON'T",
  'JUST SIP.',
  'Bold flavors. Unexpected moments. Crafted to stir things up.',
  'EXPLORE THE MENU',
  'DISCOVER QUẬY',
  'THE QUẬY SIGNATURES.',
  'Original Olong Matcha',
  'Jasmine Olong Matcha',
  'Strawberry Matcha',
  'Coconut Matcha',
  'QUẬY Matcha',
  'Lai Cloud',
  'Peace Matcha',
  'Jasmine Milk Tea',
  'Black Milk Tea',
  '+$0.75',
  'WE STIR IT UP.',
  '#0000FF',
  'empty-reserved',
];

for (const token of requiredTokens) {
  if (!bundleText.includes(token)) {
    throw new Error(`Missing required content token in bundle: ${token}`);
  }
  console.log(`[PASS] CONTENT & MENU TOKEN VERIFIED: "${token}"`);
}

if (!cssText.includes('#0000FF') && !cssText.includes('#0000ff') && !cssText.includes('blue')) {
  throw new Error('Missing brand color token in compiled CSS');
}
console.log('[PASS] COMPILED CSS DESIGN SYSTEM VERIFIED');
console.log('==================================================================');
console.log('ALL 33 QUALITY ASSURANCE CHECKS PASSED.');
console.log('==================================================================');
