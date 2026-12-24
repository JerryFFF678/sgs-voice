// 离线功能的后台脚本。只有点过「离线下载」的手机才会启用它（见 offline.js）。
// 有网：页面和 .js 照常拿最新的；没网：用手机里存的那份。图片和语音存过就直接用存的。
const SHELL = 'sgs-shell', MEDIA = 'sgs-media', META = 'sgs-meta';
const SCOPE = self.registration.scope; // 以 / 结尾
const HOME = SCOPE;

let have = null, stale = new Set(), loading = null, memo = { url: '', blob: null };
function loadState() {
  loading = (async () => {
    const m = await caches.open(META);
    const h = await m.match(SCOPE + '_have'), s = await m.match(SCOPE + '_stale');
    have = new Set(h ? Object.keys(await h.json()).map(p => new URL(p, SCOPE).href) : []);
    stale = new Set(s ? (await s.json()).map(p => new URL(p, SCOPE).href) : []);
    memo = { url: '', blob: null };
  })().catch(() => { have = have || new Set(); });
  return loading;
}
loadState();

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('message', e => { if (e.data === 'reload') e.waitUntil(loadState()); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(SCOPE)) return;
  const u = new URL(req.url), rel = u.pathname.slice(new URL(SCOPE).pathname.length);
  if (u.searchParams.has('h')) return; // 正在下载的文件，直接走网络
  if (rel === '' || rel === 'index.html') { e.respondWith(page(e)); return; }
  if (/^[^/]+\.(js|webmanifest)$/.test(rel) && rel !== 'sw.js') { e.respondWith(script(e, u)); return; }
  if (/^(audio|img)\//.test(rel)) {
    const key = u.origin + u.pathname;
    if (have && !have.has(key)) return; // 没存过：完全不插手，和平时一样
    e.respondWith(media(req, key));
  }
});

const later = ms => new Promise(r => setTimeout(r, ms));
// 信号很差时最多等 3 秒，之后先用存的那份，网络那份到了再悄悄存下来
async function netOr(e, net, cached) {
  if (!cached) return net;
  if (!navigator.onLine) { net.catch(() => {}); return cached; }
  e.waitUntil(net.catch(() => {}));
  const r = await Promise.race([net.catch(() => null), later(3000)]);
  return r && r.ok && !r.redirected ? r : cached;
}

async function page(e) {
  const c = await caches.open(SHELL), cached = await c.match(HOME);
  const net = fetch(HOME, { cache: 'no-cache' }).then(async r => {
    if (r.ok && !r.redirected && /html/.test(r.headers.get('content-type') || '')) await c.put(HOME, r.clone());
    return r;
  });
  return netOr(e, net, cached);
}

async function script(e, u) {
  const c = await caches.open(SHELL);
  const exact = await c.match(u.href);
  if (exact && u.search) return exact; // 带版本号的内容不会变
  const old = exact || await c.match(u.href, { ignoreSearch: true });
  const net = fetch(u.href, { cache: 'no-cache' }).then(async r => {
    if (r.ok && !r.redirected) {
      await c.put(u.href, r.clone());
      for (const k of await c.keys()) { const x = new URL(k.url); if (x.pathname === u.pathname && x.href !== u.href) await c.delete(k); }
    }
    return r;
  });
  return netOr(e, net, old);
}

async function media(req, key) {
  await loading;
  if (stale.has(key) && navigator.onLine) { try { const r = await fetch(req); if (r.ok) return r; } catch (x) {} }
  const res = await (await caches.open(MEDIA)).match(key);
  if (!res) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return res;
  // iPhone 播放声音时会一段一段地要（Range），必须按段回 206，否则不出声或不能拖进度
  const type = res.headers.get('content-type') || 'audio/mpeg';
  if (memo.url !== key) memo = { url: key, blob: await res.blob() };
  const blob = memo.blob, size = blob.size, m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  let a = 0, b = size - 1;
  if (m && (m[1] || m[2])) {
    if (m[1]) { a = +m[1]; if (m[2]) b = Math.min(+m[2], size - 1); }
    else a = Math.max(0, size - +m[2]);
  }
  if (a >= size || a > b) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(blob.slice(a, b + 1, type), {
    status: 206,
    headers: { 'Content-Type': type, 'Content-Length': String(b - a + 1), 'Content-Range': `bytes ${a}-${b}/${size}`, 'Accept-Ranges': 'bytes' }
  });
}
