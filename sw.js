// Change V with every new version (same as VERSION in core.js).
const V='1.0-test-12',C='pb-'+V,F='pb-fonts';
const FILES=['./','style.css','places.js','maps.js','scene.js','core.js','cards.js','more.js','manifest.webmanifest','icons/192.png','icons/180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('pb-')&&n!=C&&n!=F).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('message',e=>{if(e.data=='go')skipWaiting()});
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(F).then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type=='opaque')c.put(e.request,r.clone());return r})));
 if(u.origin!=location.origin||!u.href.startsWith(registration.scope))return;
 e.respondWith(caches.open(C).then(async c=>await c.match(e.request.mode=='navigate'&&/\/(index\.html)?$/.test(u.pathname)?'./':e.request,{ignoreSearch:true})||fetch(e.request)));
});
