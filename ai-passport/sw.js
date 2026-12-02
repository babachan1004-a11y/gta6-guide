// オフラインでも開けるようにする Service Worker。
// 自分のファイルだけを扱い、まずネットから取って、取れなければキャッシュを返す（常に最新を優先）。
// 同期先（script.google.com）など他のサイトへの通信には手を出さない。
const CACHE = 'gaip-v1';
const SHELL = ['./', 'index.html', 'app.css', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // 同期リンクの # や ?以下はキャッシュの鍵に含めない
  const key = url.origin + url.pathname;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); }
        return res;
      })
      .catch(() => caches.match(key).then((hit) => hit || caches.match(url.origin + url.pathname.replace(/[^/]*$/, '')) || Response.error())),
  );
});
