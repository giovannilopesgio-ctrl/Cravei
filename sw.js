const C='metas-1798444099725',A=["./","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png","fontes/baloo-2-latin-500-normal.woff2","fontes/baloo-2-latin-700-normal.woff2","fontes/baloo-2-latin-800-normal.woff2","fontes/orbitron-latin-700-normal.woff2","fontes/orbitron-latin-800-normal.woff2","fontes/permanent-marker-latin-400-normal.woff2","fontes/space-grotesk-latin-400-normal.woff2","fontes/space-grotesk-latin-600-normal.woff2","fontes/space-grotesk-latin-700-normal.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('metas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* página: internet primeiro, para pegar versão nova; o resto: guardado primeiro */
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(r.mode==='navigate'?fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')):caches.match(r).then(x=>x||fetch(r)))});
