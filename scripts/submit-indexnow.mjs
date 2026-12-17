/**
 * Safe IndexNow URL submission script for Onmimi.Co.
 * Usage:
 *   npm run indexnow
 * Or with explicit key/URLs:
 *   INDEXNOW_KEY=57644e17a1e14cd6a3150f48d2a22fc6 node scripts/submit-indexnow.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'onmimi-co-studio-wba6.vercel.app';
const BASE_URL = `https://${HOST}`;

// Only submit real, public, indexable URLs (never anchor fragments or preview URLs)
const URL_LIST = [`${BASE_URL}/`];

function resolveKey() {
  if (process.env.INDEXNOW_KEY) {
    return process.env.INDEXNOW_KEY.trim();
  }
  const publicDir = path.resolve(process.cwd(), 'public');
  const txtFiles = fs
    .readdirSync(publicDir)
    .filter((f) => /^[a-f0-9]{32}\.txt$/i.test(f));

  if (txtFiles.length !== 1) {
    throw new Error(
      `Expected exactly 1 IndexNow key .txt file in public/, found ${txtFiles.length}. Set INDEXNOW_KEY env var.`
    );
  }
  return fs.readFileSync(path.join(publicDir, txtFiles[0]), 'utf8').trim();
}

async function submitIndexNow() {
  const key = resolveKey();
  const keyLocation = `${BASE_URL}/${key}.txt`;

  const payload = {
    host: HOST,
    key,
    keyLocation,
    urlList: URL_LIST,
  };

  console.log(`Submitting ${URL_LIST.length} URL(s) to IndexNow...`);
  console.log(`Key location: ${keyLocation}`);

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify(payload),
  });

  const bodyText = await response.text();
  if (!response.ok) {
    console.error(`IndexNow returned HTTP ${response.status}: ${bodyText}`);
    process.exitCode = 1;
    return;
  }

  console.log(`IndexNow accepted submission (HTTP ${response.status}).`);
  if (bodyText) {
    console.log(bodyText);
  }
}

submitIndexNow().catch((err) => {
  console.error('IndexNow submission failed:', err.message);
  process.exitCode = 1;
});
