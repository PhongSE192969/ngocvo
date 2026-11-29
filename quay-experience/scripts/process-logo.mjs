import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const publicDir = path.resolve('c:/SHIPNGOC/quay-experience/public');
const logoDir = path.join(publicDir, 'images/logo');
const inputWebp = path.join(logoDir, 'quay-logo-original.webp');
const rawPath = path.join(logoDir, 'temp_raw_orig.rgba');

// Use exact native dimensions (1024x765) of the original uploaded artwork
const W = 1024;
const H = 765;

execFileSync('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-i',
  inputWebp,
  '-f',
  'rawvideo',
  '-pix_fmt',
  'rgba',
  rawPath,
]);

const buf = fs.readFileSync(rawPath);

// Sample background paper color at top-left corner
const bgR = buf[0];
const bgG = buf[1];
const bgB = buf[2];
console.log(`Original background RGB: (${bgR}, ${bgG}, ${bgB})`);

// Find tight bounding box of the original blue ink and un-matte paper background
// while keeping the exact original blue ink RGB untouched.
const alphaMap = new Float32Array(W * H);
let minX = W;
let minY = H;
let maxX = 0;
let maxY = 0;

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const idx = (y * W + x) * 4;
    const r = buf[idx];
    const g = buf[idx + 1];

    const redDiff = Math.max(0, bgR - r) / Math.max(1, bgR - 8);
    const greenDiff = Math.max(0, bgG - g) / Math.max(1, bgG - 38);
    let a = Math.max(redDiff, greenDiff);

    if (a < 0.04) {
      a = 0;
    } else {
      a = Math.min(1, (a - 0.04) / 0.82);
    }
    alphaMap[y * W + x] = a;

    if (a > 0.02) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

const pad = 12;
minX = Math.max(0, minX - pad);
minY = Math.max(0, minY - pad);
maxX = Math.min(W - 1, maxX + pad);
maxY = Math.min(H - 1, maxY + pad);

const cropW = maxX - minX + 1;
const cropH = maxY - minY + 1;
console.log(`Original Blue Logo Cropped Bounds: ${cropW}x${cropH}`);

// Export authentic original blue logo with paper background cleanly keyed out
const outBuf = Buffer.alloc(cropW * cropH * 4);
for (let y = 0; y < cropH; y++) {
  for (let x = 0; x < cropW; x++) {
    const srcIdx = (y + minY) * W + (x + minX);
    const a = alphaMap[srcIdx];
    const dstOffset = (y * cropW + x) * 4;

    if (a > 0) {
      // Un-matte the cream background from anti-aliased edge pixels so the original blue ink color is pure
      const sr = buf[srcIdx * 4];
      const sg = buf[srcIdx * 4 + 1];
      const sb = buf[srcIdx * 4 + 2];

      const origR = Math.max(0, Math.min(255, Math.round((sr - (1 - a) * bgR) / a)));
      const origG = Math.max(0, Math.min(255, Math.round((sg - (1 - a) * bgG) / a)));
      const origB = Math.max(0, Math.min(255, Math.round((sb - (1 - a) * bgB) / a)));

      outBuf[dstOffset] = origR;
      outBuf[dstOffset + 1] = origG;
      outBuf[dstOffset + 2] = origB;
      outBuf[dstOffset + 3] = Math.round(a * 255);
    } else {
      outBuf[dstOffset] = 0;
      outBuf[dstOffset + 1] = 0;
      outBuf[dstOffset + 2] = 0;
      outBuf[dstOffset + 3] = 0;
    }
  }
}

const tmpRaw = path.join(logoDir, 'temp_orig_crop.rgba');
fs.writeFileSync(tmpRaw, outBuf);
const origOutPath = path.join(logoDir, 'quay-logo-original.png');

execFileSync('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-f',
  'rawvideo',
  '-pix_fmt',
  'rgba',
  '-s',
  `${cropW}x${cropH}`,
  '-i',
  tmpRaw,
  origOutPath,
]);

fs.unlinkSync(tmpRaw);
fs.unlinkSync(rawPath);
console.log(`Saved authentic original blue logo: ${origOutPath} (${(fs.statSync(origOutPath).size / 1024).toFixed(1)} KB)`);

// Generate square Favicon & Apple Touch Icon using the ORIGINAL BLUE LOGO on a pure white (#FFFFFF) canvas
execFileSync('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-f',
  'lavfi',
  '-i',
  'color=c=#FFFFFF:s=180x180',
  '-i',
  origOutPath,
  '-filter_complex',
  '[1:v]scale=156:156:force_original_aspect_ratio=decrease:flags=lanczos[fg];[0:v][fg]overlay=(W-w)/2:(H-h)/2:format=auto',
  '-frames:v',
  '1',
  path.join(publicDir, 'apple-touch-icon.png'),
]);

execFileSync('ffmpeg', [
  '-y',
  '-loglevel',
  'error',
  '-f',
  'lavfi',
  '-i',
  'color=c=#FFFFFF:s=64x64',
  '-i',
  origOutPath,
  '-filter_complex',
  '[1:v]scale=56:56:force_original_aspect_ratio=decrease:flags=lanczos[fg];[0:v][fg]overlay=(W-w)/2:(H-h)/2:format=auto',
  '-frames:v',
  '1',
  path.join(publicDir, 'favicon.png'),
]);
console.log('Original blue favicons generated on white canvas.');
