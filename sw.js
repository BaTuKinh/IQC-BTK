// Service worker (v2): ưu tiên bản mới từ mạng, mất mạng thì dùng bản đã lưu.
// Không đụng tới api.github.com (khác nguồn) nên không ảnh hưởng đồng bộ dữ liệu.
const CACHE = 'iqc-shell-v13-13';
const SHELL = ['./', './index.html', './app.html', './demo.html','./lich.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './gioi-thieu.html', './tac-gia.jpg', './demo.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/data.json')) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(m => m || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
