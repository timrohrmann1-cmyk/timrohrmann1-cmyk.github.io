// Grace Swipe offline cache, made by scripts/pages.mjs. Do not edit.
const CACHE = 'gs-5d2372d8224c';
const PRECACHE = ["/","/_expo/static/js/web/__common-ef9e8efc9f665a5f34f2f3f4bc24952b.js","/_expo/static/js/web/__expo-metro-runtime-bb21d83bfcba176144b133f9db5631d8.js","/_expo/static/js/web/chapters-2f7bec2b6e20c37d16ea99ced63fa04f.js","/_expo/static/js/web/index-0ba606465830738f5e0ae19bd12b3d52.js","/_expo/static/js/web/index-69820127b17de4ff6d5d783958aeed05.js","/_expo/static/js/web/index-f9e979f4039522ddfee7ac61415e4bdb.js","/_expo/static/js/web/words-c640420a1de3dff0e04c1ffe91fba277.js","/apple-touch-icon.png","/assets/assets/art/consolator.e6c17706f1b77d255fbdc2a647bb5b63.jpg","/assets/assets/art/daniel.c311617f457589e30996d91f1a9de584.jpg","/assets/assets/art/gethsemane.8944cc9a8585a55e63e9636d980d72ac.jpg","/assets/assets/art/light.951e53fa69c3588452248b6a752a8349.jpg","/assets/assets/art/resurrection.1ff451ed113cc4c35c5b9a66203ccefd.jpg","/assets/assets/art/sermon.ec7915c0595d2d4695e9492e7add0c45.jpg","/assets/assets/art/shepherds.fc72641d30ecbe50defaae69306688c8.jpg","/assets/assets/fonts/EBGaramond_400Regular.1b7af15a526222a4237335f039996d5c.ttf","/assets/assets/fonts/EBGaramond_400Regular_Italic.aab8d9315cc5038a7c7132f845a04029.ttf","/assets/assets/fonts/EBGaramond_500Medium.4e3b2ac411690f635ea6b3f9c3fe494d.ttf","/assets/assets/fonts/SourceSans3_400Regular.af03462c68dcfa7f08c8f789983723a2.ttf","/assets/assets/fonts/SourceSans3_600SemiBold.811446fcaed3dd7a8c4465ff4e2d5b29.ttf","/favicon.ico","/favicon.png","/icon-192.png","/icon-512.png","/impressum.html","/manifest.json","/privacy.html","/terms.html"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('gs-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok && url.pathname === '/') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('/', copy)); }
      return res;
    }).catch(() => caches.match(url.pathname, { ignoreSearch: true }).then((hit) => hit || caches.match('/'))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    // A Bible book chunk opened once stays readable offline.
    if (res.ok && url.pathname.includes('/bible-')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  })));
});
