/* Service Worker «Засыпай» — настоящий офлайн.
   Кладите этот файл рядом с index.html на хостинге. */
const CACHE = "zasypai-v45";;

self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){
      return c.addAll(["./", "./index.html", "./dnevnik.html", "./statyi.html", "./skolko-dolzhen-spat-rebenok.html", "./support.html", "./pamyat.html", "./ritual-zasypaniya.html", "./vo-skolko-ukladyvat-rebenka.html", "./belyy-shum-dlya-novorozhdennyh.html", "./nochnye-kormleniya.html"]);
    })
  );
});

self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function(hit){
      return hit || fetch(e.request).then(function(res){
        const copy = res.clone();
        caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
        return res;
      }).catch(function(){ return caches.match("./"); });
    })
  );
});
