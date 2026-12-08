// Service worker: รับแจ้งเตือนออเดอร์ QR (Web Push) แม้จอดับหรือปิด POS อยู่
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'ออเดอร์ใหม่', {
    body: d.body || '', tag: d.tag || 'order', renotify: true, requireInteraction: true, silent: false, vibrate: [300, 100, 300, 100, 300],
    icon: 'icon-180.png', badge: 'icon-180.png', data: { url: d.url || './#bar' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './#bar', self.registration.scope).href;
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) { if (c.url.startsWith(self.registration.scope)) { await c.focus(); try { await c.navigate(url); } catch (_) {} return; } }
    await self.clients.openWindow(url);
  })());
});
