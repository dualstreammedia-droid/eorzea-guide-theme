// FF14ファンフェス マイプラン：公開終了（2026-12-02）。保存していた古い画面と画像を消して、以後は毎回ネットから終了画面を出す
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('ff26') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }).then(function () {
    return self.clients.matchAll({ type: 'window' });
  }).then(function (cs) {
    cs.forEach(function (c) { if (c.navigate) c.navigate(c.url); });
  }));
});
