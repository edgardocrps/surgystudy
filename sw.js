// SurgyStudy: guarda la app en el teléfono para que abra sin internet.
// App (html, js, datos): primero la red, para recibir versiones nuevas; sin señal, la copia guardada.
// Imágenes y audios: primero la copia guardada (no cambian), y se guardan la primera vez que se ven.
const APP = 'surgystudy-app';
const MEDIA = 'surgystudy-media';
const ARCHIVOS = ['./', './index.html', './app.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './icons.js?v=4', './app.js?v=11', './fonts/Sora-latin.woff2', './fonts/Sora-latin-ext.woff2', './fonts/JetBrainsMono-latin.woff2', './fonts/JetBrainsMono-latin-ext.woff2',
  './data/modulos.js', './data/radiologia.js'];  // los temas (data/<id>-N.js) se guardan al abrirlos

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => Promise.all(ARCHIVOS.map(a => c.add(a).catch(() => {})))).then(() => self.skipWaiting()));
});
// La app ya no tiene audio: se borran los MP3 que quedaron guardados en el teléfono
self.addEventListener('activate', e => { e.waitUntil(caches.open(MEDIA).then(c => c.keys().then(ks => Promise.all(ks.filter(k => /\/audio\//.test(new URL(k.url).pathname)).map(k => c.delete(k))))).catch(() => {}).then(() => self.clients.claim())); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const media = /\.(webp|png|jpe?g|mp3|m4a|ogg)$/i.test(url.pathname) && !/icon-/.test(url.pathname);
  if (url.origin !== self.location.origin && !media) return;   // Supabase (datos, sesión) no pasa por aquí
  if (media) {
    e.respondWith(caches.open(MEDIA).then(async c => {
      // Siempre se guarda el archivo completo (sin Range) bajo la URL limpia
      const key = new Request(url.href);
      let full = await c.match(key);
      if (!full) {
        const res = await fetch(key);
        if (!res || res.status !== 200) return res;
        await c.put(key, res.clone());
        full = res;
      }
      const range = req.headers.get('range');
      if (!range) return full;
      // Audio: el reproductor pide trozos (Range) para saltar a una frase; se responden desde la copia guardada
      const buf = await full.arrayBuffer();
      const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
      let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : buf.byteLength - 1;
      if (!m[1] && m[2]) { start = buf.byteLength - +m[2]; end = buf.byteLength - 1; }
      end = Math.min(end, buf.byteLength - 1);
      return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
        'Content-Type': full.headers.get('Content-Type') || 'audio/mpeg', 'Content-Length': String(end - start + 1),
        'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Accept-Ranges': 'bytes' } });
    }));
    return;
  }
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) { const copia = res.clone(); caches.open(APP).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
