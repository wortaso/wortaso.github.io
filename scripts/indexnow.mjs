// Tells IndexNow search engines (Bing, Yandex, Seznam, ...) about every URL in the
// live sitemap. Runs in the deploy workflow after GitHub Pages is updated.
// The key is public by design: it must match the file served at /<key>.txt.
const SITE = "https://wortaso.app";
const KEY = "c7d6abef1ee69d06dc0f917109909b67";

const index = await (await fetch(`${SITE}/sitemap-index.xml`)).text();
const sitemaps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = [];
for (const sm of sitemaps) {
  const xml = await (await fetch(sm)).text();
  urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: "wortaso.app",
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls,
  }),
});
console.log(`IndexNow: submitted ${urls.length} URLs, HTTP ${res.status}`);
// 200 = accepted, 202 = accepted, key not yet verified. Anything else is logged but
// doesn't fail the deploy.
