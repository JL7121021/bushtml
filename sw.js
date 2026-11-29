'use strict';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_) {}
  const title = data.title || '巴士天氣助手通知';
  const options = {
    body: data.body || '時間到了',
    icon: data.icon || 'png/bus.png',
    badge: 'png/bus.png',
    tag: data.tag || 'hkbus-push',
    renotify: true,
    data: { url: data.url || '/' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/';
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const target = new URL(url, self.location.origin).href;
    for (const client of list) if (client.url === target && 'focus' in client) return client.focus();
    return self.clients.openWindow(target);
  }));
});
