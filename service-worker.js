self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("rafa-love-app").then(cache => {
      return cache.addAll([
        "/",
        "/index.html",
        "/css/love.css",
        "/js/love.js",
        "/images/heart.png",
        "/images/biubiubiu.gif",
        "/MP3/1.mp3"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
