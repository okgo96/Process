// 파일을 수정해 재배포할 때마다 버전 번호를 올리세요 (구버전 캐시 삭제용)
var VER='pipecalc-v1';
var FILES=['./','./index.html','./manifest.webmanifest','./ci.png','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(VER).then(function(c){
  return Promise.all(FILES.map(function(f){return c.add(f).catch(function(){})}));
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k!==VER}).map(function(k){return caches.delete(k)}));
 }).then(function(){return self.clients.claim()}));
});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 e.respondWith(
  fetch(e.request).then(function(r){
   var cp=r.clone(); caches.open(VER).then(function(c){c.put(e.request,cp)}); return r;
  }).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('./index.html')})})
 );
});
