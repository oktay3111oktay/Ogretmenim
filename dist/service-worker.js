const CACHE='duru-ogretmenim-v6677-20270102';
const APP_SHELL=['./staged-question-supplement-v6676.js?v=20270102-6676','./staged-tests-v6673.js?v=20270102-6677','./question-quality-preview-v6667.js?v=20261220-6670','./pedagogy-authored-v6668.js?v=20261210-6668','./difficulty-rubric-v6674.js?v=20270102-6676','./pedagogy-review-v6668.js?v=20270102-6676','./performance-v6657.js?v=20261226-6672','./source-score-audit-v6655.js?v=20261209-6655','./','./index.html','./veli-ilerleme-v6513.js?v=20261210-6663','./fenomen-content-v6520.js?v=20261209-6655','./daily-study-v6519.js?v=20261210-6666','./turkish-content-v6520.js?v=20261209-6656','./turkish-upgrade-v6520.js?v=20270102-6676','./test-flow-v6521.js?v=20261210-6666','./gtt-integrity-v6522.js?v=20261121-6570','./deep-source-fix-v6653.js?v=20261209-6654','./language-skills-v6550.js?v=20261203-6647','./religion-skills-v6560.js?v=20261119-6560','./religion-school-v6560.js?v=20261119-6560','./core-skills-v6570.js?v=20261121-6570','./rewards-v6530.js?v=20270102-6676','./badge-variety-v6620.js?v=20261122-6620','./assets/sushi-art-v6650.js','./reward-store-v6600.js?v=20270102-6676','./resource-library-v6580.js?v=20270102-6676','./assets/korebe-reward-v6530.png','./assets/reward-home-v6610.webp','./assets/rewards-v6610/balon.webp','./assets/rewards-v6610/basketbol.webp','./assets/rewards-v6610/evde-sushi.webp','./assets/rewards-v6610/film-gecesi.webp','./assets/rewards-v6610/hazine-avi.webp','./assets/rewards-v6610/kutu-oyunlari.webp','./assets/rewards-v6610/masa-tenisi.webp','./assets/rewards-v6610/monopoly.webp','./assets/rewards-v6610/patlamis-misir.webp','./assets/rewards-v6610/restoranda-sushi.webp','./assets/rewards-v6610/sicak-soguk.webp','./din-kulturu-yazili-2026.js?v=20261102-511','./manifest.webmanifest?v=20261209-2','./icon-192.png?v=20261209-2','./icon-512.png?v=20261209-2'];

self.addEventListener('install',event=>{
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_SHELL.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))));
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key.startsWith('duru-ogretmenim-')&&key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  if(/\/(?:manifest\.webmanifest|icon-192\.png|icon-512\.png)$/.test(url.pathname)){
    event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{if(!response.ok)return caches.match(event.request).then(hit=>hit||response);return response;}).catch(()=>caches.match(event.request).then(hit=>hit||Response.error())));
    return;
  }

  if(url.pathname.endsWith('/resource-library-v6580.js')){
    event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)));}return response;}).catch(()=>caches.match(event.request)));
    return;
  }
  const isPage=event.request.mode==='navigate'||url.pathname.endsWith('/index.html');
  if(isPage){
    event.respondWith(
      fetch(event.request,{cache:'no-store'})
        .then(response=>{
          if(response.ok){
            const copy=response.clone();
            caches.open(CACHE).then(cache=>cache.put(event.request,copy));
          }
          return response;
        })
        .catch(()=>caches.match(event.request).then(hit=>hit||caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{
      if(response.ok){
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put(event.request,copy));
      }
      return response;
    }))
  );
});
