// ============================================================
//  SERVICE WORKER — offline shell + notification handling
// ============================================================
const CACHE = 'career-os-v2';
const SHELL = [
  '/',
  '/index.html',
  '/js/main.js',
  '/styles/base.css',
  '/styles/components.css',
  '/styles/protocol.css',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for navigation, cache-first for assets. Never cache Firebase/googleapis.
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // let Firebase/CDN go straight to network
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/index.html')));
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => cached))
  );
});

// ---- Notification click → focus/open the app ----
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ('focus' in c) return c.focus(); }
      if (self.clients.openWindow) return self.clients.openWindow('/');
    })
  );
});

// ---- Locally-scheduled reminder (works while SW alive / on supported browsers) ----
// The real "app-closed" push comes from FCM via the Cloud Function (see functions/).
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'LOCAL_REMINDER') {
    const { title, body } = e.data;
    self.registration.showNotification(title || 'Career OS', {
      body: body || 'Time for today\u2019s task.',
      icon: '/icons/icon-192.png',
      badge: '/icons/icon-192.png',
      tag: 'career-os-reminder',
    });
  }
});
