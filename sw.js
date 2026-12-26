// Trang đã chuyển sang claude.ai (2026-12-26): xóa bản lưu trên máy rồi tự gỡ.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ds => Promise.all(ds.filter(k => k.startsWith('sakuko-hrd-')).map(k => caches.delete(k))))
  .then(() => self.registration.unregister())));
