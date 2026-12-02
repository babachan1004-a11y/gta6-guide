// 移転済み。以前この場所に登録された Service Worker を外し、そのキャッシュを消す。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.delete('gaip-v1').then(() => self.registration.unregister()));
});
