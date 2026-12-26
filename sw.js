/* Offline copy. Bump VERSION whenever any game file changes, or players keep the old copy. Never touches other sites or other games' copies:
   it only ever deletes caches whose name starts with its own PREFIX (from js/name.js). */
importScripts('js/name.js');
const VERSION = 's1.3', PREFIX = GAME.SAVE_ID + '-', CACHE = PREFIX + VERSION;
const CORE = ['./', 'index.html', 'style.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  ...['name', 'core', 'audio', 'chars', 'wardrobe', 'chars2', 'items', 'items2', 'rooms', 'engine', 'places', 'snow', 'korea', 'deco', 'ui', 'holidays', 'designs', 'makers', 'input', 'names', 'online', 'main'].map(f => 'js/' + f + '.js'),
  // the shared sign-in and its checked Firebase copy (family-shared, copied in by tools/sync.py)
  ...['config/firebase.js', 'config/libraries.js', 'core/signin.js', 'vendor/firebase/10.12.2/firebase-app-compat.js', 'vendor/firebase/10.12.2/firebase-auth-compat.js',
    'vendor/firebase/10.12.2/firebase-database-compat.js'].map(f => 'shared/' + f)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});
