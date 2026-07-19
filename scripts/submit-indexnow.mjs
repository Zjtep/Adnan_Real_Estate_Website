// Submits every URL in the live sitemap to IndexNow (Bing, Yandex, etc.)
// so new/changed pages get crawled without waiting on a scheduled crawl.
// Run after publishing content changes: npm run indexnow
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE = 'https://www.soldbyadnan.com';
const HOST = new URL(SITE).hostname;
const PUBLIC_DIR = fileURLToPath(new URL('../public', import.meta.url));

const UUID_TXT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.txt$/i;

function findKeyFile() {
  const keyFile = readdirSync(PUBLIC_DIR).find((name) => UUID_TXT.test(name));
  if (!keyFile) {
    throw new Error(
      'No IndexNow key file found in public/. Generate a key and add public/<key>.txt containing it.'
    );
  }
  return keyFile.replace(/\.txt$/, '');
}

async function fetchSitemapUrls() {
  const indexRes = await fetch(`${SITE}/sitemap-index.xml`);
  if (!indexRes.ok) {
    throw new Error(`Failed to fetch sitemap-index.xml: ${indexRes.status}`);
  }
  const indexXml = await indexRes.text();
  const sitemapUrls = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

  const pageUrls = new Set();
  for (const sitemapUrl of sitemapUrls) {
    const res = await fetch(sitemapUrl);
    if (!res.ok) continue;
    const xml = await res.text();
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      pageUrls.add(match[1]);
    }
  }
  return [...pageUrls];
}

async function main() {
  const key = findKeyFile();
  const urlList = await fetchSitemapUrls();

  if (urlList.length === 0) {
    throw new Error('No URLs found in sitemap; aborting IndexNow submission.');
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key,
      keyLocation: `${SITE}/${key}.txt`,
      urlList,
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`IndexNow submission failed: ${res.status} ${res.statusText} ${body}`);
  }

  console.log(`IndexNow submission accepted (${res.status}).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exitCode = 1;
});
