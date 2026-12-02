// Service worker mínimo: permite instalar la app. No guarda nada en caché, así siempre se ve la versión más nueva.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request))});
