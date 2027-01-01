// 离线下载：把页面、图片、语音存进手机，没网也能用。后台部分在 sw.js。
// 要下载哪些文件、有没有更新，看 offline-list.json（每次提交后由 GitHub 自动生成，不用手改）。
(() => {
const MEDIA = 'sgs-media', META = 'sgs-meta', SHELL = 'sgs-shell';
const BASE = new URL('./', location.href).href, abs = p => new URL(p, BASE).href;
const OK = 'serviceWorker' in navigator && 'caches' in window && !!(window.crypto && crypto.subtle);
const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const APP = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const AUTO_MAX = 10e6; // 小于 10 MB 的更新自动补上，更大的让用户自己点
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
let list = null, have = {}, on = new Set(ls.get('sgs-off-packs') || []); // on = 用户选过要存的内容
let run = null, note = '', pick = null, armed = '', openVol = {};

// ---------- 内容分组 ----------
const eps = () => (window.SGS_YANYI || []).flatMap(v => v.eps).filter(e => e.audio);
const GROUPS = [
  { id: 'core', name: '武将和卡牌', sub: '头像、台词、卡牌、音效、嘴炮' },
  { id: 'skv', name: '技能和典故朗读', sub: '武将面板里神・赖念的那些' },
  { id: 'skins', name: '官网立绘', sub: '武将的各种皮肤图' },
  { id: 'story', name: '神的宝库和配乐', sub: '神说装备、神说武将、背景音乐' }
];
function groupOf(p) {
  if (p.startsWith('audio/yanyi/') || p.startsWith('img/yy/')) return '';
  if (p.startsWith('audio/skv/')) return 'skv';
  if (p.startsWith('img/skins/')) return 'skins';
  if (/^audio\/(story|bgm)\//.test(p)) return 'story';
  return 'core';
}
let packs = {}; // id -> 文件名数组
function buildPacks() {
  packs = { core: [], skv: [], skins: [], story: [] };
  if (!list) return;
  const skv = new Set(Object.values(window.SGS_SKV || {}));
  for (const p in list) {
    const g = groupOf(p);
    if (!g || (g === 'skv' && skv.size && !skv.has(p.slice(10, -4)))) continue;
    packs[g].push(p);
  }
  for (const e of eps()) {
    const pics = [window.SGS_YYPIC, window.SGS_YYPIC_F].flatMap(o => Object.values((o || {})[e.n] || {}));
    packs['yy' + e.n] = [...new Set([e.audio, ...pics])].filter(p => list[p]);
  }
}
const missing = id => (packs[id] || []).filter(p => have[p] !== list[p][1]);
const bytes = ps => ps.reduce((s, p) => s + list[p][0], 0);
const full = id => !!(packs[id] && packs[id].length) && !missing(id).length;
const mb = n => n >= 1e9 ? (n / 1e9).toFixed(2) + ' GB' : n < 1e6 ? Math.max(0.1, n / 1e6).toFixed(1) + ' MB' : Math.round(n / 1e6) + ' MB';
const savedBytes = () => list ? bytes(Object.keys(have).filter(p => list[p])) : 0;

// ---------- 存取状态 ----------
async function readMeta(k) { const r = await (await caches.open(META)).match(abs(k)); return r ? r.json() : null; }
async function writeMeta(k, v) { await (await caches.open(META)).put(abs(k), new Response(JSON.stringify(v), { headers: { 'Content-Type': 'application/json' } })); }
let saving = Promise.resolve();
function saveHave() {
  return saving = saving.catch(() => {}).then(async () => {
    await writeMeta('_have', have);
    await writeMeta('_stale', list ? Object.keys(have).filter(p => list[p] && have[p] !== list[p][1]) : []);
    const w = navigator.serviceWorker.controller; if (w) w.postMessage('reload');
  });
}
async function loadList() {
  try {
    const r = await fetch('offline-list.json', { cache: 'no-cache' });
    if (!r.ok) throw 0;
    list = await r.json();
    if (on.size) writeMeta('_list', list).catch(() => {});
  } catch (e) { if (!list) list = await readMeta('_list').catch(() => null); }
  buildPacks();
}
// 以手机里真正存着的文件为准（系统可能自己清理过）
async function checkReal() {
  if (!(await caches.has(MEDIA))) { have = {}; return; }
  const real = new Set((await (await caches.open(MEDIA)).keys()).map(r => r.url));
  for (const p in have) if (!real.has(abs(p))) delete have[p];
}

// ---------- 下载 ----------
async function startWorker() {
  await navigator.serviceWorker.register('sw.js');
  await navigator.serviceWorker.ready;
}
// 页面本身和所有 .js
async function saveShell() {
  const c = await caches.open(SHELL), r = await fetch(BASE, { cache: 'no-cache' });
  if (!r.ok || r.redirected) throw new Error('net');
  const html = await r.clone().text();
  const srcs = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => abs(m[1])).concat(abs('manifest.webmanifest'));
  for (const u of srcs) if (!u.includes('?') || !(await c.match(u))) {
    const x = await fetch(u, { cache: 'no-cache' }); if (!x.ok) throw new Error('net'); await c.put(u, x);
  }
  await c.put(BASE, r); // 最后才换页面，保证它要用的 .js 都已经存好
  const keep = new Set([...srcs, BASE]);
  for (const k of await c.keys()) if (!keep.has(k.url)) await c.delete(k);
}
async function sha(buf) {
  const h = new TextEncoder().encode(`blob ${buf.byteLength}\0`), all = new Uint8Array(h.length + buf.byteLength);
  all.set(h); all.set(new Uint8Array(buf), h.length);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 10);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shown = () => document.hidden ? new Promise(r => { const f = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', f); r(); } }; document.addEventListener('visibilitychange', f); }) : null;
async function getFile(p, cache, job) {
  const want = list[p][1];
  for (let i = 0; ; i++) {
    await shown(); if (job.stop) return;
    try {
      const r = await fetch(`${p}?h=${want}`, { cache: 'no-store', signal: job.ac.signal });
      if (!r.ok) throw new Error('http ' + r.status);
      const buf = await r.arrayBuffer();
      if (await sha(buf) !== want) throw new Error('changed');
      if (job.stop) return;
      await cache.put(abs(p), new Response(buf, { headers: { 'Content-Type': r.headers.get('content-type') || '', 'Content-Length': String(buf.byteLength) } }));
      have[p] = want; job.got += buf.byteLength; job.n++; return;
    } catch (e) {
      if (job.stop) return;
      if (e.name === 'QuotaExceededError') { job.why = 'full'; job.stop = true; job.ac.abort(); return; }
      if (document.hidden) { i = -1; continue; } // 切到后台时断掉的，回来再试
      if (i >= 3) { job.bad.push(p); if (!navigator.onLine || job.bad.length >= 12) { job.why = 'net'; job.stop = true; job.ac.abort(); } return; }
      await sleep(600 * 2 ** i);
    }
  }
}
async function download(ids, quiet) {
  if (run) return;
  const job = run = { stop: false, ac: new AbortController(), got: 0, n: 0, bad: [], total: 0, why: '', quiet };
  note = ''; paint();
  let lock = null;
  try {
    // 先确认这个浏览器真的能离线，再记下选了什么
    try { await startWorker(); } catch (e) { job.why = navigator.onLine ? 'sw' : 'net'; throw e; }
    ids.forEach(i => on.add(i)); ls.set('sgs-off-packs', [...on]);
    await saveShell();
    await writeMeta('_list', list);
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    const q = [...new Set(ids.flatMap(missing))];
    job.total = bytes(q);
    if (navigator.storage && navigator.storage.estimate) {
      const s = await navigator.storage.estimate().catch(() => null);
      if (s && s.quota && s.quota - s.usage < job.total * 1.05) { job.why = 'full'; job.stop = true; }
    }
    try { if (!quiet) lock = await navigator.wakeLock.request('screen'); } catch (e) {}
    const cache = await caches.open(MEDIA); let k = 0, last = Date.now();
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (k < q.length && !job.stop) {
        await getFile(q[k++], cache, job); progress();
        if (Date.now() - last > 3000) { last = Date.now(); saveHave(); }
      }
    }));
  } catch (e) { job.why = job.why || (e && e.name === 'QuotaExceededError' ? 'full' : 'net'); }
  if (job.why !== 'sw') await saveHave().catch(() => {});
  try { if (lock) lock.release(); } catch (e) {}
  run = null;
  if (job.why === 'full') note = '手机空间不够了，已经下好的都还在。清理一些空间，或者少选几项再点下载。';
  else if (job.why === 'sw') note = '这个浏览器不支持离线下载。请换手机自带的浏览器打开（苹果用 Safari，安卓用 Chrome），微信等 App 里打开的可能不行。';
  else if (job.why === 'net' || job.bad.length) note = '网络断了一下，已经下好的都还在。网络好了再点一次下载，会接着下。';
  else if (job.stop) note = '已暂停，再点下载会接着下。';
  if (quiet) note = '';
  pick = null; paint();
}
async function remove(ids) {
  const c = await caches.open(MEDIA);
  ids.forEach(i => on.delete(i)); ls.set('sgs-off-packs', [...on]);
  await Promise.all(ids.flatMap(i => packs[i] || []).filter(p => have[p]).map(async p => { await c.delete(abs(p)); delete have[p]; }));
  await saveHave();
}
async function removeAll() {
  on.clear(); have = {}; ls.del('sgs-off-packs');
  for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === BASE) await r.unregister();
  for (const k of [MEDIA, META, SHELL]) await caches.delete(k);
}
// 每次有网打开：换掉改过的文件，删掉不再用的旧文件
async function sync() {
  await startWorker(); await saveShell();
  if (!list) return;
  if (eps().length && window.SGS_SKV && window.SGS_YYPIC) { // 数据都正常加载了才敢清理
    const used = new Set(Object.values(packs).flat()), old = Object.keys(have).filter(p => !used.has(p));
    if (old.length) { const c = await caches.open(MEDIA); for (const p of old) { await c.delete(abs(p)); delete have[p]; } }
  }
  await saveHave();
  const done = new Set(ls.get('sgs-off-done') || []), ids = [...on].filter(i => done.has(i) && missing(i).length);
  if (ids.length && bytes(ids.flatMap(missing)) <= AUTO_MAX) await download(ids, true);
}

// ---------- 界面 ----------
const css = document.createElement('style');
css.textContent = `#offWrap{position:relative;width:calc(100% - 24px);max-width:876px;margin:10px auto 0}#offWrap[hidden]{display:none}#offHide{position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;border:0;background:none;color:var(--mute);font:22px/1 system-ui,sans-serif;cursor:pointer}
#offBar{display:block;width:100%;min-height:40px;padding:6px 44px;border:1px solid var(--line);border-radius:20px;background:var(--panel);color:var(--mute);font:600 14px/1.4 system-ui,sans-serif;cursor:pointer}#offBar.ok{color:var(--wu);border-color:currentColor}
#off{position:fixed;inset:0;z-index:11;display:none;background:#000a;align-items:flex-end;justify-content:center}#off.on{display:flex}
#off .bx{position:relative;background:var(--panel);color:var(--ink);width:100%;max-width:640px;max-height:88vh;overflow:auto;overscroll-behavior:contain;border-radius:16px 16px 0 0;border-top:6px solid var(--gold);padding:16px 16px 0}
#off h2{margin:0 48px 4px 0;font-size:20px}#off p{margin:4px 0 10px;font-size:14px;color:var(--mute)}#off .x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:26px;cursor:pointer}
#off .tip{padding:10px 12px;border:1px solid var(--gold);border-radius:10px;color:var(--ink)}#off .tip b{display:block}
#off .row{display:flex;align-items:center;gap:10px;min-height:52px;border-bottom:1px solid var(--line);font-size:15px}#off .row label{flex:1;display:flex;align-items:center;gap:10px;min-height:48px;cursor:pointer}#off .row input{flex:none;width:20px;height:20px;accent-color:var(--shen)}#off .row span{flex:1}#off .row small{display:block;font:13px system-ui,sans-serif;color:var(--mute)}
#off .row em{flex:none;font:13px system-ui,sans-serif;color:var(--mute);font-variant-numeric:tabular-nums}#off .row.ok em{color:var(--wu);font-weight:700}
#off .del,#off .more{flex:none;min-height:44px;min-width:44px;padding:0 8px;border:0;background:none;color:var(--mute);font:13px system-ui,sans-serif;text-decoration:underline;cursor:pointer}#off .del.sure{color:var(--shu);font-weight:700}
#off .eps{padding-left:22px}
#off .ft{position:sticky;bottom:0;background:var(--panel);padding:12px 0 calc(16px + env(safe-area-inset-bottom))}#off .go{width:100%;min-height:50px;border:0;border-radius:25px;background:var(--gold);color:#1d140d;font:700 17px system-ui,sans-serif;cursor:pointer}#off .go:disabled{opacity:.5}
#off .bar{height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin:0 0 6px}#off .bar i{display:block;height:100%;width:0;background:var(--wu)}
#offToast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:20;max-width:calc(100vw - 32px);padding:10px 16px;border-radius:20px;background:#1d140d;color:#f4e7cf;font:14px/1.4 system-ui,sans-serif;box-shadow:0 4px 16px #0008}#offToast:not(.on){display:none}
.offep{display:inline-block;min-height:40px;margin:0 0 12px;padding:4px 14px;border:1px solid var(--line);border-radius:20px;background:none;color:inherit;font:600 14px system-ui,sans-serif;cursor:pointer}.offep.ok{color:var(--wu);border-color:currentColor}`;
document.head.appendChild(css);
const bar = document.createElement('button'); bar.id = 'offBar'; bar.type = 'button';
const wrap = document.createElement('div'), hideBtn = document.createElement('button'); wrap.id = 'offWrap';
hideBtn.id = 'offHide'; hideBtn.type = 'button'; hideBtn.textContent = '×'; hideBtn.setAttribute('aria-label', '关闭离线下载提示'); wrap.append(bar, hideBtn);
const box = document.createElement('div'); box.id = 'off'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', '离线下载');
const toastEl = document.createElement('div'); toastEl.id = 'offToast'; toastEl.setAttribute('role', 'status');
let toastT = 0;
function toast(t) { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 3500); }

const epLabel = n => { const id = 'yy' + n; return full(id) ? '✓ 本集已下载，没网也能听' : run && !run.quiet && on.has(id) ? '正在下载…' : `⬇ 下载本集${packs[id] && list ? ' · ' + mb(bytes(missing(id))) : ''}`; };
function barText() {
  if (run && !run.quiet) return `正在下载 ${run.total ? Math.floor(run.got / run.total * 100) : 0}%，请不要锁屏`;
  if (!on.size) return '⬇ 离线下载：存到手机，没网也能用';
  if (!list) return '离线下载';
  const left = [...on].flatMap(missing);
  return left.length ? `离线内容还差 ${mb(bytes(left))}，点这里补上` : `✓ 已存到手机 ${mb(savedBytes())}，没网也能用`;
}
function progress() {
  bar.textContent = barText();
  if (!run) return;
  const i = box.querySelector('.bar i'), t = box.querySelector('.offpt');
  if (i) i.style.width = (run.total ? run.got / run.total * 100 : 0) + '%';
  if (t) t.textContent = run.total ? `已下载 ${mb(run.got)}，共 ${mb(run.total)}` : '正在准备…';
}
function row(id, name, sub) {
  const miss = missing(id), ok = full(id), part = !ok && miss.length < (packs[id] || []).length;
  return `<div class="row${ok ? ' ok' : ''}"><label><input type="checkbox" data-p="${id}"${ok || pick.has(id) ? ' checked' : ''}${ok || run ? ' disabled' : ''}><span>${name}${sub ? `<small>${sub}</small>` : ''}</span><em>${ok ? '✓ ' + mb(bytes(packs[id])) : (part ? '还差 ' : '') + mb(bytes(miss))}</em></label>${(ok || part) && !run ? `<button type="button" class="del${armed === id ? ' sure' : ''}" data-d="${id}">${armed === id ? '确认删除' : '删除'}</button>` : ''}</div>`;
}
// 关掉的提示条不再出现；情况变了（比如下载好了、有内容要补）才会再出现一次。入口在右上角音乐菜单最下面
const barKind = () => run && !run.quiet ? 'run' : !on.size ? 'new' : !list ? 'wait' : [...on].some(i => missing(i).length) ? 'left' : 'ok';
let leftHidden = false; // 「还差多少」只在这次打开期间关掉，免得上飞机才发现没下完
function paintBar() {
  const k = barKind(); bar.textContent = barText(); bar.classList.toggle('ok', k === 'ok');
  hideBtn.hidden = k === 'run';
  wrap.hidden = k === 'left' ? leftHidden : k !== 'run' && (ls.get('sgs-off-hide') || []).includes(k === 'wait' ? 'ok' : k);
}
hideBtn.addEventListener('click', () => {
  const k = barKind();
  if (k === 'left') leftHidden = true; else ls.set('sgs-off-hide', [...new Set([...(ls.get('sgs-off-hide') || []), k === 'wait' ? 'ok' : k])]);
  paintBar(); toast('已关闭。以后从右上角音乐按钮的菜单最下面打开');
});
const want = () => [...pick].filter(i => packs[i] && !full(i));
function paint() {
  paintBar();
  document.querySelectorAll('[data-offep]').forEach(b => { b.textContent = epLabel(b.dataset.offep); b.classList.toggle('ok', full('yy' + b.dataset.offep)); });
  if (list) ls.set('sgs-off-done', [...new Set([...(ls.get('sgs-off-done') || []), ...[...on].filter(full)])].filter(i => on.has(i)));
  if (!box.classList.contains('on')) return;
  const top = box.firstElementChild ? box.firstElementChild.scrollTop : 0;
  let h = '<div class="bx"><h2>离线下载</h2><button type="button" class="x" data-x aria-label="关闭">×</button>';
  if (!OK) h += '<p class="tip"><b>这里不能离线下载</b>请用手机自带的浏览器（苹果用 Safari，安卓用 Chrome）打开这个网页再试。微信里打开的不行。</p>';
  else if (!list) h += `<p class="tip">${navigator.onLine ? '正在读取清单…' : '现在没有网络，连上 Wi-Fi 再来下载。'}</p>`;
  else {
    if (!pick) pick = new Set([...(on.size ? on : GROUPS.map(g => g.id))]);
    h += '<p>连着 Wi-Fi 时下载好，坐飞机或者没信号时从同一个地方打开，照样能看能听。</p>';
    if (IOS && !APP) h += '<p class="tip"><b>苹果手机请先加到主屏幕</b>点浏览器的“分享”按钮，选“添加到主屏幕”，再从桌面图标打开这个网页，在那里下载。桌面图标和浏览器各存各的，在浏览器里下载的，桌面图标里用不了，而且一段时间不打开可能会被系统清掉。</p>';
    h += GROUPS.map(g => row(g.id, g.name, g.sub)).join('');
    h += '<h2 style="margin-top:18px">说书</h2><p>选想听的卷，点“选集”可以只挑几集。插图也会一起存。</p>';
    const BK = { sg: '神说演义', shz: '神说水浒', xyj: '神说西游', hlm: '神说红楼' }; let bk = '';
    (window.SGS_YANYI || []).forEach((v, i) => {
      const ids = v.eps.filter(e => e.audio).map(e => 'yy' + e.n); if (!ids.length) return;
      if ((v.book || 'sg') !== bk) { bk = v.book || 'sg'; h += `<p style="margin-top:12px"><b>${BK[bk] || ''}</b></p>`; }
      const okN = ids.filter(full).length, all = okN === ids.length, ms = ids.flatMap(missing);
      h += `<div class="row${all ? ' ok' : ''}"><label><input type="checkbox" data-v="${i}"${ids.every(x => full(x) || pick.has(x)) ? ' checked' : ''}${all || run ? ' disabled' : ''}><span>${v.vol}<small>${ids.length} 集${okN && !all ? `，已下载 ${okN} 集` : ''}</small></span><em>${all ? '✓ ' + mb(bytes(ids.flatMap(x => packs[x]))) : mb(bytes(ms))}</em></label><button type="button" class="more" data-o="${i}" aria-expanded="${!!openVol[i]}">${openVol[i] ? '收起' : '选集'}</button></div>`;
      if (openVol[i]) h += '<div class="eps">' + v.eps.filter(e => e.audio).map(e => row('yy' + e.n, `第${e.n % 100}集 ${e.title}`)).join('') + '</div>';
    });
    if (on.size && !run) h += `<div class="row"><span>已占用 ${mb(savedBytes())}</span><button type="button" class="del${armed === 'all' ? ' sure' : ''}" data-d="all">${armed === 'all' ? '确认全部删除' : '全部删除'}</button></div>`;
    const w = want();
    h += '<div class="ft">' + (note ? `<p class="tip" role="status">${note}</p>` : '')
      + (run ? '<div class="bar"><i></i></div><p class="offpt"></p><p>下载时请让屏幕亮着，停在这个网页。</p><button type="button" class="go" data-stop>暂停</button>'
        : `<button type="button" class="go" data-go${w.length && navigator.onLine ? '' : ' disabled'}>${!navigator.onLine ? '现在没有网络' : w.length ? `下载所选 · ${mb(bytes(w.flatMap(missing)))}` : on.size ? '✓ 选中的都下载好了' : '请先选择内容'}</button>`) + '</div>';
  }
  box.innerHTML = h + '</div>'; box.firstElementChild.scrollTop = top; progress();
}
async function open() {
  box.classList.add('on'); armed = ''; if (!run) { note = ''; pick = null; } paint();
  if (!OK || run) return;
  await loadList(); await checkReal().catch(() => {}); if (on.size) saveHave().catch(() => {}); paint();
}
const close = () => box.classList.remove('on');
bar.addEventListener('click', open);
box.addEventListener('click', async e => {
  if (e.target === box || e.target.closest('[data-x]')) { close(); return; }
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.o != null) { openVol[b.dataset.o] = !openVol[b.dataset.o]; paint(); }
  else if ('stop' in b.dataset) { if (run) { run.stop = true; run.ac.abort(); } }
  else if ('go' in b.dataset) download(want());
  else if (b.dataset.d) {
    if (armed !== b.dataset.d) { armed = b.dataset.d; paint(); return; }
    armed = ''; b.disabled = true;
    if (b.dataset.d === 'all') await removeAll(); else await remove([b.dataset.d]);
    pick = new Set(on); note = '已删除。'; paint();
  }
});
box.addEventListener('change', e => {
  const t = e.target; armed = '';
  const ids = t.dataset.p ? [t.dataset.p] : window.SGS_YANYI[t.dataset.v].eps.filter(x => x.audio).map(x => 'yy' + x.n);
  ids.forEach(i => t.checked ? pick.add(i) : pick.delete(i)); paint();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
document.addEventListener('click', async e => {
  if (e.target.closest && e.target.closest('[data-offopen]')) { document.getElementById('bgmMenu').hidden = true; document.getElementById('bgmBtn').setAttribute('aria-expanded', false); open(); return; }
  const b = e.target.closest && e.target.closest('[data-offep]');
  if (b) { // 说书页「下载本集」
    const id = 'yy' + b.dataset.offep;
    if (!OK || (IOS && !APP && !on.size) || run || full(id)) { open(); return; }
    if (!list) await loadList();
    if (list && navigator.onLine) { await download([id]); if (note) toast(note); } else toast('现在没有网络');
    return;
  }
  // 没网时老板键打不开知乎，会卡在报错页回不来
  if (!navigator.onLine && e.target.closest && e.target.closest('#bossBtn')) { e.preventDefault(); toast('没有网络，老板键打不开知乎。声音已经停了'); }
}, true);
addEventListener('online', () => paint()); addEventListener('offline', () => paint());

window.sgsOff = {
  toast,
  epBtn: n => `<button type="button" class="offep${full('yy' + n) ? ' ok' : ''}" data-offep="${n}">${epLabel(n)}</button>`,
  epMark: n => full('yy' + n) ? ' · ✓ 已下载' : ''
};
document.addEventListener('DOMContentLoaded', async () => {
  document.getElementById('main').before(wrap); document.body.append(box, toastEl); paint();
  if (!OK) return;
  if (on.size) have = await readMeta('_have').catch(() => null) || {};
  if (on.size && !(await caches.has(MEDIA))) have = {};
  // 没下载过的人不多花流量：清单等打开下载页时才读
  if (on.size) { await loadList(); paint(); if (navigator.onLine) sync().catch(() => {}).then(paint); }
});
})();
