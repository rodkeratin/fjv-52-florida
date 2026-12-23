/* CP LIVE GAME service worker — free Web Push (same system as Coach Pro / EasyBeautyAI) */
/* version: n1.1 — 2026-12-13 (no cache used; page is network-served).
   Bumping SW_VERSION (i.e. changing this file's bytes) is what makes the
   browser discover the new worker; it activates immediately
   (skipWaiting + clients.claim) and the page reloads itself once onto
   the fresh build — see the SW watcher in index.html. Bumped for the
   n1.1 index (monotonic clocks, light-theme stack, carrier rotation,
   stadium art swap) so phones that loaded n1.0 pick it up. */
/* n2.1 — UNIVERSAL FIT LOCK pass (2026-12-23), bytes changed so phones pick up the new build. */
var SW_VERSION = 'n2.1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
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
