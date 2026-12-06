import fs from 'node:fs';
import path from 'node:path';

const HOST = '2027jichangcbs.click';
const KEY = 'f0d1a40415319567f21ae9fe5e020c31';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const candidates = [
  path.resolve('docs/.vitepress/dist/sitemap.xml'),
  path.resolve('sitemap.xml')
];
const sitemapPath = candidates.find((p) => fs.existsSync(p));

if (!sitemapPath) {
  console.error('Error: sitemap.xml not found in docs/.vitepress/dist/ or project root.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => u.startsWith(`https://${HOST}`) && !/\/go(\/|\.html)/i.test(u));

if (urls.length === 0) {
  console.error('Error: No valid URLs found in sitemap.xml.');
  process.exit(1);
}

console.log(`Loaded ${urls.length} URLs from ${sitemapPath}`);

const BATCH_SIZE = 10000;
for (let i = 0; i < urls.length; i += BATCH_SIZE) {
  const batch = urls.slice(i, i + BATCH_SIZE);
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: batch
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const body = await res.text();
  console.log(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: HTTP ${res.status} ${res.statusText}${body ? ' - ' + body : ''}`);

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}
