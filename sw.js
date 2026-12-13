/* CP LIVE GAME service worker — free Web Push (same system as Coach Pro / EasyBeautyAI) */
/* version: 2026-12-13 (no cache used; page is network-served) */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let data = { title: 'CP LIVE GAME', body: 'New alert from CP LIVE GAME' };
  try { data = Object.assign(data, e.data.json()); } catch (_) {
    if (e.data) data.body = e.data.text();
  }
  e.waitUntil(self.registration.showNotification(data.title, {
    body: data.body,
    icon: 'icon-180.png',
    badge: 'icon-180.png',
    data: { url: data.url || './index.html' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './index.html';
  e.waitUntil(clients.matchAll({ type: 'window' }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
