const CACHE = 'isf-v72';
const ASSETS = ['./', './index.html','./curso.js', './curso2.js', './curso3.js', './curso4.js', './curso5.js', './extras.js', './extras2.js', './extras3.js', './extras4.js', './extras5.js', './stories.js', './stories2.js','./stories3.js','./stories4.js','./stories5.js','./extras9.js', './extras6.js', './extras7.js','./extras8.js', './kids-data.js', './kids.js', './kids-parent.js','./kids-gram-data.js','./kids-gram.js', './kids-only.js', './kids-data2.js', './kids2.js', './kids-sync.js','./audio-index.js','./audio-pack.js','./gram-data1.js','./gram-data2.js','./gram-data3.js','./gram-data4.js','./gram.js','./restart.js','./ui-fix.js', './kids.html', './manifest-kids.json', './icon-kids-180.png', './icon-kids-192.png', './icon-kids-512.png', './icon-kids-maskable-512.png', './icon-kids.svg',  './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'isf-audio').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rede primeiro (pega atualizações). Sem rede, ou com rede muito lenta (wi-fi de avião sem internet),
// responde com o cache depois de 4 s.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('/audio/')) return;   // mp3: o app cuida (cache isf-audio)
  const fromCache = () => caches.match(e.request,{ignoreSearch:true}).then(r => r || caches.match('./index.html'));
  const net = fetch(e.request, { cache: 'no-store' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  });
  const slow = new Promise(res => setTimeout(() => caches.match(e.request,{ignoreSearch:true}).then(r => r ? res(r) : null), 4000));
  e.respondWith(Promise.race([net.catch(() => fromCache()), slow]).then(r => r || net.catch(() => fromCache())));
});
