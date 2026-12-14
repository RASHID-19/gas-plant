// Network first for the app page only; never caches data from the server.
const C='gas-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request)));
});
// إشعارات الموبايل
self.addEventListener('push',e=>{
  let d={}; try{d=e.data?e.data.json():{};}catch(_){d={body:e.data?e.data.text():''};}
  const red=(d.tag||'').startsWith('flag-'); const tag=red?d.tag.slice(5):d.tag;
  e.waitUntil(self.registration.showNotification(d.title||'معمل الغاز',{body:d.body||'',tag:tag||undefined,renotify:!!tag,dir:'rtl',lang:'ar',
    icon:red?'icon-alert.png':'icon-192.png',badge:'icon-192.png',requireInteraction:red,vibrate:red?[500,150,500,150,900]:[200],
    data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){ if(c.url.startsWith(self.registration.scope)&&'focus' in c){ c.postMessage('refresh'); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
