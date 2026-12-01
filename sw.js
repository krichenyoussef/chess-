/* Offline cache for Chess Coach. Bump VERSION whenever you upload changed files. */
const VERSION='chess-coach-v1';
const SHELL=['./','index.html','manifest.webmanifest','puzzles.json','carlsen.json',
  'stockfish-19-lite-single.js','stockfish-19-lite-single.wasm','stockfish-19-single.js','sf-full-worker.js',
  'icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png','icons/favicon-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!=='chess-coach-engine'&&k!=='chess-coach-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // big full-engine parts: download once, then always from the device
  if(/sf19full-\d\.wasm$/.test(url.pathname)){e.respondWith(caches.open('chess-coach-engine').then(async c=>{const hit=await c.match(req);if(hit)return hit;const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}));return}
  // Google Fonts: use the saved copy, refresh in the background
  if(/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){e.respondWith(caches.open('chess-coach-fonts').then(async c=>{const hit=await c.match(req);const net=fetch(req).then(r=>{c.put(req,r.clone());return r}).catch(()=>hit);return hit||net}));return}
  if(url.origin!==location.origin)return;
  // the page itself: try the network first so updates arrive, fall back to the saved copy offline
  if(req.mode==='navigate'){e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put('index.html',cp));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req)));
});
