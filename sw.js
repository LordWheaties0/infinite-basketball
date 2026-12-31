// make build refreshes this revision whenever the shell or worker changes.
const revision = '9f9a7f4c5c4b28f93bcff12aabd67e705fd24b6149df8547aa9765d7a31de5f8'
const prefix = 'infinite-basketball:' + self.registration.scope + ':'
const cacheName = prefix + revision
const assets = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']
const paths = new Map(assets.map(name => [new URL(name, self.registration.scope).pathname, name]))
paths.set(new URL(self.registration.scope).pathname, 'index.html')
paths.set(new URL('Infinite-Basketball-10.0-RC.html', self.registration.scope).pathname, 'index.html')

self.addEventListener('install', event => {
  // A failed download must leave the last working shell in control.
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(assets.map(name => new Request(name, {cache: 'reload'})))))
})

self.addEventListener('message', event => {
  if (event.data === 'apply-update') event.waitUntil(self.skipWaiting())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  const asset = paths.get(url.pathname)
  const navigation = request.mode === 'navigate'
  if (!asset && !navigation) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const hit = asset && await cache.match(asset)
    if (hit) return hit
    try {
      const response = await fetch(request)
      if (asset && response.ok) event.waitUntil(cache.put(asset, response.clone()).catch(() => {}))
      return response
    } catch {
      if (!navigation) return Response.error()
      return await cache.match('index.html') || new Response(
        '<!doctype html><title>Infinite Basketball</title><h1>Offline</h1><p>Reconnect to download the game again. Your saves stay on this device.</p>',
        {headers: {'Content-Type': 'text/html; charset=utf-8'}})
    }
  })())
})
