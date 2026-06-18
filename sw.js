const CACHE_NAME = 'circle-lf-v1';
// Указываем файлы, которые нужно намертво сохранить в память
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// При первой установке приложения скачиваем всё в кэш
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Перехватываем запросы: если интернета нет, берём файл из кэша
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
