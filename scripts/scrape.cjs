const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://ukmlaquestionbank.com';

async function fetchJSON(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } catch (err) {
    console.error(`Fetch error ${url}:`, err.message);
    return null;
  }
}

async function fetchHTML(url) {
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.text();
  } catch (err) {
    console.error(`Fetch error ${url}:`, err.message);
    return null;
  }
}

async function main() {
  console.log("Fetching site info...");
  const siteInfo = await fetchJSON(`${BASE_URL}/wp-json`);
  console.log("Site Name:", siteInfo?.name, "| Description:", siteInfo?.description);

  console.log("Fetching pages...");
  const pages = await fetchJSON(`${BASE_URL}/wp-json/wp/v2/pages?per_page=100`) || [];
  console.log(`Fetched ${pages.length} pages`);

  console.log("Fetching posts...");
  const posts = await fetchJSON(`${BASE_URL}/wp-json/wp/v2/posts?per_page=100`) || [];
  console.log(`Fetched ${posts.length} posts`);

  console.log("Fetching categories...");
  const categories = await fetchJSON(`${BASE_URL}/wp-json/wp/v2/categories?per_page=100`) || [];

  console.log("Fetching media...");
  const media = await fetchJSON(`${BASE_URL}/wp-json/wp/v2/media?per_page=100`) || [];
  console.log(`Fetched ${media.length} media items`);

  // Also fetch homepage raw HTML to get exact header, footer, favicon link, scripts, styles
  console.log("Fetching raw HTML of home...");
  const homeHTML = await fetchHTML(BASE_URL);

  const dataDir = path.join(__dirname, '../src/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(path.join(dataDir, 'site.json'), JSON.stringify(siteInfo, null, 2));
  fs.writeFileSync(path.join(dataDir, 'pages.json'), JSON.stringify(pages, null, 2));
  fs.writeFileSync(path.join(dataDir, 'posts.json'), JSON.stringify(posts, null, 2));
  fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2));
  fs.writeFileSync(path.join(dataDir, 'media.json'), JSON.stringify(media, null, 2));
  if (homeHTML) {
    fs.writeFileSync(path.join(dataDir, 'home.html'), homeHTML);
  }

  console.log("Scrape completed successfully!");
}

main().catch(console.error);
