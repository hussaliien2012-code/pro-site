
const CACHE_NAME = "pro-site-v4";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./styles/style.css",

  // Font Awesome
  "./fontawesome/css/all.min.css",
  "./fontawesome/webfonts/fa-brands-400.woff2",
  "./fontawesome/webfonts/fa-regular-400.woff2",
  "./fontawesome/webfonts/fa-solid-900.woff2",
  "./fontawesome/webfonts/fa-v4compatibility.woff2",

  // Images
  "./imgs/IMG-20260728-WA0014.jpg",
  "./imgs/avatar-01.png",
  "./imgs/avatar-02.png",
  "./imgs/avatar-04.png",
  "./imgs/avatar-05.png",
  "./imgs/avatar-06.png",
  "./imgs/cat-01.jpg",
  "./imgs/cat-02.jpg",
  "./imgs/cat-03.jpg",
  "./imgs/cat-04.jpg",
  "./imgs/cat-05.jpg",
  "./imgs/cat-06.jpg",
  "./imgs/cat-07.jpg",
  "./imgs/cat-08.jpg",
  "./imgs/discount-background1.jpg",
  "./imgs/discount-background2.jpg",
  "./imgs/discount.png",
  "./imgs/dots.png",
  "./imgs/events.png",
  "./imgs/features-01.jpg",
  "./imgs/features-02.jpg",
  "./imgs/features-03.jpg",
  "./imgs/file_0000000024c48210951c254c3d8cbc11.png",
  "./imgs/gallery-01.png",
  "./imgs/gallery-02.png",
  "./imgs/gallery-03.jpg",
  "./imgs/gallery-04.png",
  "./imgs/gallery-05.jpg",
  "./imgs/gallery-06.png",
  "./imgs/hosting-advanced.png",
  "./imgs/hosting-basic.png",
  "./imgs/hosting-professional.png",
  "./imgs/landing-image.png",
  "./imgs/megamenu.png",
  "./imgs/pro-site-icon-192-new.png",
  "./imgs/pro-site-icon-512-new.png",
  "./imgs/skills.png",
  "./imgs/stats.jpg",
  "./imgs/team-01.jpg",
  "./imgs/team-02.jpg",
  "./imgs/team-03.jpg",
  "./imgs/team-04.jpg",
  "./imgs/team-05.png",
  "./imgs/team-06.png",
  "./imgs/team-07.jpg",
  "./imgs/team-08.png",
  "./imgs/video-preview.jpg",
  "./imgs/work-steps-1.png",
  "./imgs/work-steps-2.png",
  "./imgs/work-steps-3.png",
  "./imgs/work-steps.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );

  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      );
    })
  );

  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
