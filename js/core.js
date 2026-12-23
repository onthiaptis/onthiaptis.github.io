// LÕI: trạng thái, lưu trữ (trình duyệt + tài khoản Claude), âm thanh, ghi âm, gọi Claude.
const $ = (q, r = document) => r.querySelector(q), H = s => s instanceof Tx ? s : String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const B = s => s instanceof Tx ? new Tx(B(s.en), B(s.vi)) : H(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'), app = $('#app'), dlg = $('#dlg');
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const VN = { G:T('Grammar', 'Ngữ pháp'), V:T('Vocabulary', 'Từ vựng'), R:T('Reading', 'Đọc'), L:T('Listening', 'Nghe'), W:T('Writing', 'Viết'), S:T('Speaking', 'Nói'), T:T('Mock test', 'Thi thử'), X:T('Mistake review', 'Ôn lỗi') };
const TAGN = { syn:T('Synonyms', 'Từ đồng nghĩa'), def:T('Word definitions', 'Định nghĩa từ'), use:T('Words in sentences', 'Dùng từ trong câu'), pair:T('Word pairs (collocations)', 'Kết hợp từ (collocations)'), cohesion:T('Text flow and sentence order', 'Mạch văn, sắp xếp câu'), context:T('Words in context', 'Từ theo ngữ cảnh'), gist:T('Main idea', 'Ý chính'), detail:T('Specific details', 'Thông tin chi tiết'), infer:T('Inference', 'Suy luận'), attitude:T('Speaker\'s attitude', 'Thái độ người nói'), scan:T('Scanning', 'Quét thông tin'), vocab:T('Guessing word meaning', 'Đoán nghĩa từ') };
const tagName = k => { const [s, t] = k.split(':'); return s === 'G' ? GRAMMAR[t].name : T('{0}: {1}', '{0}: {1}', VN[s], TAGN[t] || t); };
// D: dữ liệu đã lưu hoặc do Claude trả về, dạng chữ thường hoặc {en, vi}; luôn được thoát ký tự
const D = x => x && typeof x === 'object' ? new Tx(String(H(x.en ?? '')), String(H(x.vi ?? ''))) : H(old(x));
const bi = x => x && typeof x === 'object' ? { en:String(x.en ?? ''), vi:String(x.vi ?? '') } : String(x ?? '');
const PL = x => x && x.en !== undefined ? (document.documentElement.dataset.lang === 'bi' && x.vi ? `${x.en} (${x.vi})` : x.en) : String(x ?? '');

// chuỗi tiếng Việt đã lưu ở phiên bản trước
const OLD = { 'Lập lộ trình theo kết quả đầu vào':T('Plan built from your placement result', 'Lập lộ trình theo kết quả đầu vào'), 'Bỏ trống':T('Left blank', 'Bỏ trống') };
const old = x => { if (typeof x !== 'string') return x; if (OLD[x]) return OLD[x]; let m;
  if (m = x.match(/^Hoàn thành ngày (\d+)$/)) return T('Day {0} completed', 'Hoàn thành ngày {0}', m[1]);
  if (m = x.match(/^Cập nhật sau Đề thi thử ([AB])$/)) return T('Updated after Mock test {0}', 'Cập nhật sau Đề thi thử {0}', m[1]);
  if (m = x.match(/^Đổi thời lượng thành (\d+) phút mỗi ngày$/)) return T('Daily study time changed to {0} minutes', 'Đổi thời lượng thành {0} phút mỗi ngày', m[1]); return x; };
const blankMain = () => ({ set:{ minutes:60, start:'', bi:true }, prof:null, entry:null, tags:{}, plan:null, weights:null, done:{}, log:[], srs:{}, errs:[], changes:[], hist:[], draft:{} });
/* NƠI LƯU: mỗi người đăng nhập một ngăn riêng, trang chỉ mở ngăn của người đang đăng nhập.
   Trình duyệt: ema2.<uid>.<tên bản ghi>. Tài khoản: data/users/<uid>/<tên bản ghi>, chỉ chính tài khoản đó đọc được. Chưa đăng nhập: uid = anon.
   ready = đã biết ai đang mở trang. Trước lúc đó không hiện và không ghi bài của ai cả. */
const PARTS = ['main', 'level', 'placement', 'mockA', 'mockB'], DB = {}, stamp = {};
let M, ready = false, who = { uid:'anon' }, viewer = { name:'', mode:'local' }; // mode: local = chỉ có trình duyệt, site = website riêng có máy chủ, dùng mã học, guest = chưa đăng nhập, device = đã đăng nhập nhưng chỉ lưu trên máy, account = lưu vào tài khoản
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }, del(k) { try { localStorage.removeItem(k); } catch {} } };
const LK = (name, uid = who.uid) => `ema2.${uid}.${name}`;
// base = mốc của bản mà máy này đã đồng bộ lần cuối, dùng để biết ai đã sửa sau đó
let base = {}; const setBase = (k, u) => { base[k] = u; LS.set(LK('base'), base); };
const fresh = k => k === 'main' ? blankMain() : { ans:{}, sec:{} }, revive = (k, d) => k === 'main' ? Object.assign(blankMain(), d) : d;
function readLocal() { for (const k of PARTS) { const x = LS.get(LK(k)); DB[k] = x ? revive(k, x.d) : fresh(k); if (x) stamp[k] = x.u; else delete stamp[k]; } M = DB.main; base = LS.get(LK('base')) || {}; }
const hasWork = db => !!(db.main?.prof || Object.keys(db.main?.cur?.u || {}).length || db.main?.log?.length || Object.keys(db.main?.done || {}).length || PARTS.slice(1).some(k => Object.keys(db[k]?.ans || {}).length || Object.keys(db[k]?.sec || {}).length));
for (const k of PARTS) { DB[k] = fresh(k); const x = LS.get('ema2.' + k); if (x) { const y = LS.get(LK(k)); if (!y || y.u < x.u) LS.set(LK(k), x); LS.del('ema2.' + k); } } // chuyển dữ liệu của phiên bản trước
M = DB.main; const lastUid = LS.get('ema2.who')?.uid || 'anon';
// nút song ngữ: đổi tại chỗ bằng CSS, không vẽ lại trang nên dùng được giữa giờ thi
const LANG = () => `<button data-a="lang" class="lang" aria-pressed="${document.documentElement.dataset.lang === 'bi'}" aria-label="Bilingual: show Vietnamese"><span class="lg">+ Tiếng Việt</span><span class="sh">+ VI</span></button>`;
function setLang(on) { const v = !!on; document.documentElement.dataset.lang = v ? 'bi' : 'en'; document.querySelectorAll('.lang').forEach(b => b.setAttribute('aria-pressed', v)); }
{ const b0 = LS.get(LK('main', lastUid))?.d?.set?.bi; setLang(b0 !== undefined ? b0 : true); }
let remote = null, pulled = false, busy = false, timer = 0, lastPull = 0; const queue = new Map();
const sync = t => { $('#sync').innerHTML = t; };
// website riêng: gom 15 giây một lần cho nhẹ máy chủ; rời trang thì gửi ngay
const enqueue = (name, u, json) => { queue.set(name, { u, json }); if (viewer.mode === 'site') { timer ||= setTimeout(push, 15000); return; } clearTimeout(timer); timer = setTimeout(push, 2000); };
function save(k = 'main') { if (!ready) return; stamp[k] = Math.max(Date.now(), (base[k] || 0) + 1); if (LS.set(LK(k), { u:stamp[k], d:DB[k] })) { if (!remote) sync(T('Saved on this device', 'Đã lưu trên máy này')); } else sync(T('This browser cannot save your work', 'Không lưu được trên trình duyệt này')); enqueue(k, stamp[k], JSON.stringify(DB[k])); }
const SAVED = () => viewer.mode === 'site' ? T('Saved automatically', 'Đã tự động lưu') : T('Saved to your account', 'Đã lưu vào tài khoản');
async function push() { clearTimeout(timer); timer = 0; if (!remote || busy) return; busy = true; const uid = who.uid;
  try { if (!pulled) { const hit = await pull(); if (hit && !examOpen()) render(); }
    while (queue.size) { const [name, v] = [...queue][0]; queue.delete(name);
      try { await remote.doc(name).set({ ...v, b:base[name] || 0 }); if (uid !== who.uid) break; setBase(name, v.u); }
      catch (e) { if (uid !== who.uid) break; if (!queue.has(name)) queue.set(name, v); if (e.status !== 409) throw e; // máy khác vừa lưu bản mới hơn
        if (examOpen()) setBase(name, e.u); else { queue.delete(name); remote.again(); if (await pull()) render(); } } }
    sync(SAVED()); } catch { sync(T('Saved on this device only', 'Chỉ lưu trên máy này')); if (queue.size && viewer.mode === 'site') timer = setTimeout(push, 30000); } busy = false; }
const cap = n => window.claude?.use ? Promise.race([claude.use(n).catch(() => null), new Promise(r => setTimeout(() => r(null), 65000))]) : Promise.resolve(null);
let AI = null; const aiReady = cap('sample').then(x => AI = x);
// Đồng bộ: bản nào mới hơn thì dùng. Nếu cả hai nơi cùng thay đổi kể từ lần đồng bộ cuối thì giữ bản có nhiều bài hơn
async function pull() { let hit = false; const uid = who.uid;
  for (const k of PARTS) { const s = await remote.doc(k).get(); if (uid !== who.uid) return false; const r = s.exists ? s.data() : null, here = stamp[k] || 0, b = base[k] || 0;
    if (!r) { if (here) enqueue(k, here, JSON.stringify(DB[k])); continue; } if (r.u === here) { setBase(k, r.u); continue; }
    const mine = JSON.stringify(DB[k]); let take = r.u > here; if (here && here !== b && r.u !== b && (b || here > r.u)) take = r.json.length >= mine.length;
    if (take) { DB[k] = revive(k, JSON.parse(r.json)); stamp[k] = r.u; setBase(k, r.u); queue.delete(k); hit = true; LS.set(LK(k), { u:r.u, d:DB[k] }); }
    else { setBase(k, r.u); if (r.u > here) { stamp[k] = Math.max(Date.now(), r.u + 1); LS.set(LK(k), { u:stamp[k], d:DB[k] }); } enqueue(k, stamp[k], mine); } }
  M = DB.main; pulled = true; lastPull = Date.now(); if (hit) { setLang(M.set.bi); if (X) X.A = DB[X.id]; } return hit; }
const wait = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
async function connect() {
  if (viewer.mode === 'site') remote = siteStore(); else { const db = await cap('db'); if (!db) { viewer.mode = 'device'; return true; } const col = db.collection('data/users/' + who.uid); remote = { again() {}, doc:k => col.doc(k) }; }
  try { const hit = await pull(); if (viewer.mode !== 'site') viewer.mode = 'account'; sync(SAVED()); push(); if (ready && !examOpen() && (hit || location.hash === '#me')) render(); return true; }
  catch { if (viewer.mode !== 'site') viewer.mode = 'device'; sync(T('Saved on this device only', 'Chỉ lưu trên máy này')); if (ready && location.hash === '#me') render(); return false; } }
// Rời trang: gửi ngay phần chưa lưu. Quay lại: xem máy khác có bài mới không
document.addEventListener('visibilitychange', async () => { if (!ready || !remote) return; if (document.hidden) { if (queue.size) push(); return; }
  if (Date.now() - lastPull < 20000 || busy || examOpen()) return; remote.again(); try { if (await pull() && !examOpen()) render(); if (queue.size) push(); sync(SAVED()); } catch {} });
addEventListener('pagehide', () => { if (queue.size) push(); });
function enter(uid) { queue.clear(); who = { uid }; LS.set('ema2.who', who); readLocal(); setLang(M.set.bi !== undefined ? M.set.bi : true); }
const start = () => { ready = true; render(); };
// không xác định được người đăng nhập trên máy đã có người khác dùng: không mở bài của người đó
const unknown = () => new Promise(r => { act.reload = () => location.reload(); act.guest = r; app.innerHTML = `<section class="band deep"><div class="in"><h1>${T('We could not check who is signed in', 'Chưa xác định được ai đang đăng nhập')}</h1><p>${T('Your saved work stays closed until we know it is you.', 'Bài đã lưu chưa được mở cho tới khi biết chắc đó là bạn.')}</p><div class="row">${btn('reload', '', T('Try again', 'Thử lại'), 'p')}${btn('guest', '', T('Continue without an account', 'Tiếp tục không cần tài khoản'))}</div></div></section>`; });
async function boot() {
  if (!window.claude?.use && document.readyState !== 'complete') await new Promise(r => addEventListener('load', r));
  if (!window.claude?.use) { if (await siteBoot()) return; viewer.mode = 'local'; enter('anon'); return start(); }
  viewer.mode = 'guest';
  const user = await Promise.race([cap('user'), wait(12000, null)]); let id = user ? await Promise.race([user.id().catch(() => undefined), wait(8000)]) : undefined;
  if (id === undefined && lastUid !== 'anon') await unknown();
  if (!id) { enter('anon'); return start(); }
  enter(id); viewer.mode = 'device'; user.me?.().then(m => { viewer.name = String(m?.name || ''); chip(); if (ready && location.hash === '#me') render(); }).catch(() => {});
  const c = connect(); if (!stamp.main) await Promise.race([c, wait(8000)]); start(); if (await c) adopt();
}
// Bài làm trên trình duyệt này lúc chưa đăng nhập: chỉ nhập khi tài khoản còn trống và người dùng xác nhận là của mình
async function adopt() { const old = {}; for (const k of PARTS) old[k] = LS.get(LK(k, 'anon'))?.d; if (!hasWork(old) || hasWork(DB) || examOpen() || LS.get(LK('asked'))) return;
  const yes = viewer.mode === 'site' ? 1 : await ask(T('Is this work yours?', 'Bài làm này có phải của bạn?'), `<p>${T('Someone used this browser without signing in and left some work here. Add it to your account only if it was you.', 'Có người đã làm bài trên trình duyệt này khi chưa đăng nhập. Chỉ thêm vào tài khoản nếu đó là bạn.')}</p>`, [[T('Yes, add it to my account', 'Đúng, thêm vào tài khoản'), 1, 'p'], [T('No, it is not mine', 'Không phải của tôi'), 0]]);
  if (yes === null) return; if (!yes) { LS.set(LK('asked'), 1); return; }
  for (const k of PARTS) if (old[k]) { DB[k] = revive(k, old[k]); LS.del(LK(k, 'anon')); } M = DB.main; for (const k of PARTS) save(k); await recs('anon', who.uid); setLang(M.set.bi); render(); }
const examOpen = () => location.hash.startsWith('#exam') || location.hash.startsWith('#lt-') || location.hash.startsWith('#ctest') || location.hash === '#do';

// Hộp thoại
function ask(title, body, buttons) { return new Promise(r => { dlg.innerHTML = `<div><h3>${H(title)}</h3><div>${body}</div><div class="row">${buttons.map((b, i) => `<button class="${b[2] || ''}" data-i="${i}">${H(b[0])}</button>`).join('')}</div></div>`; dlg.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { dlg.close(); r(buttons[b.dataset.i][1]); } }; dlg.oncancel = () => r(null); dlg.showModal(); }); }

// Âm thanh
let snd = null; const stopSound = () => { if (snd) { snd.onended = snd.onerror = snd.ontimeupdate = null; snd.pause(); snd = null; } };
// một phần tử Audio dùng chung: iPhone và iPad chỉ cho tự phát trên phần tử đã được chạm mở trước đó
const AUD = new Audio(); AUD.preload = 'auto';
function play(id, { onTime, onEnd, onErr } = {}) { stopSound(); AUD.src = 'audio/' + id + '.mp3'; snd = AUD; const s = snd; s.ontimeupdate = () => onTime && s.duration && onTime(s.currentTime / s.duration); s.onended = () => { snd = null; onEnd && onEnd(); }; s.onerror = () => { snd = null; (onErr || onEnd || (() => {}))(); }; s.play().catch(() => s.onerror && s.onerror()); return s; }

// Bản ghi âm nằm trong IndexedDB của trình duyệt, không gửi đi đâu
const idb = () => new Promise((r, j) => { const q = indexedDB.open('ema2', 1); q.onupgradeneeded = () => q.result.createObjectStore('rec'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); });
const RK = k => `${who.uid}.p0.${k}`;
// chuyển (to) hoặc xóa (không có to) mọi bản ghi âm của một ngăn
async function recs(from, to) { try { const d = await idb(), a = `${from}.p0.`; await new Promise(r => { const t = d.transaction('rec', 'readwrite'), st = t.objectStore('rec'), q = st.openCursor(IDBKeyRange.bound(a, a + '\uffff')); q.onsuccess = () => { const c = q.result; if (!c) return; if (to) st.put(c.value, `${to}.p0.${c.key.slice(a.length)}`); c.delete(); c.continue(); }; t.oncomplete = t.onerror = r; }); } catch {} }
async function putRec(k, blob) { k = RK(k); try { const d = await idb(); await new Promise((r, j) => { const t = d.transaction('rec', 'readwrite'); t.objectStore('rec').put(blob, k); t.oncomplete = r; t.onerror = j; }); return true; } catch { return false; } }
async function getRec(k) { try { const d = await idb(); return await new Promise(r => { const q = d.transaction('rec').objectStore('rec').get(RK(k)); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); }); } catch { return null; } }
async function showRec(k, el) { const b = await getRec(k); if (b && el.isConnected) { const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(b); a.style.maxWidth = '100%'; el.replaceChildren(a); } else if (el.isConnected) el.innerHTML = T('No recording on this device.', 'Không có bản ghi trên máy này.'); }

const Mic = { stream:null, ctx:null, an:null, asr:null,
  async open() {
    const perm = await Promise.race([cap('permissions'), new Promise(r => setTimeout(() => r(null), 1500))]);
    if (perm) try { await perm.request(['microphone', 'speech']); } catch {}
    if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(Error('no'), { name:'NotSupported' });
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.stream = await navigator.mediaDevices.getUserMedia({ audio:{ echoCancellation:true, noiseSuppression:true } }); await this.ctx.resume().catch(() => {}); this.an = this.ctx.createAnalyser(); this.an.fftSize = 1024; this.ctx.createMediaStreamSource(this.stream).connect(this.an);
  },
  level() { if (!this.an) return 0; const a = new Uint8Array(1024); this.an.getByteTimeDomainData(a); let s = 0; for (const v of a) s += (v - 128) ** 2; return Math.sqrt(s / 1024) / 128; },
  start(onLevel) {
    const chunks = [], R = new MediaRecorder(this.stream, { audioBitsPerSecond:32000 }), t0 = Date.now(); let fin = '', inter = '', live = true, quiet = 0, n = 0, run = 0, longest = 0, heard = false;
    R.ondataavailable = e => e.data.size && chunks.push(e.data);
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let sr = null;
    const listen = () => { if (!SR || !live || this.asr === false) return; try { sr = new SR(); sr.lang = 'en-GB'; sr.continuous = true; sr.interimResults = true; sr.onresult = e => { inter = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (x.isFinal) fin += x[0].transcript.trim() + ' '; else inter += x[0].transcript; } this.asr = true; }; sr.onerror = e => { if (['not-allowed', 'service-not-allowed'].includes(e.error)) this.asr = false; }; sr.onend = () => { if (inter) { fin += inter + ' '; inter = ''; } if (live) setTimeout(listen, 150); }; sr.start(); } catch {} };
    listen(); R.start(1000);
    const iv = setInterval(() => { const l = this.level(); n++; if (l < .012) { quiet++; if (heard) run++; longest = Math.max(longest, run); } else { heard = true; run = 0; } onLevel && onLevel(Math.min(1, l * 6)); }, 100);
    return { stop:() => new Promise(r => { live = false; clearInterval(iv); const dur = Math.round((Date.now() - t0) / 1000); R.onstop = async () => { await new Promise(z => setTimeout(z, 700)); const text = (fin + inter).trim(); r({ blob:new Blob(chunks, { type:R.mimeType || 'audio/webm' }), text, dur, quiet:n ? Math.round(quiet / n * 100) : 0, longest:Math.round(longest / 10) }); }; try { sr && sr.stop(); } catch {} R.state !== 'inactive' ? R.stop() : R.onstop(); }) };
  },
  close() { this.stream?.getTracks().forEach(t => t.stop()); this.ctx?.close().catch(() => {}); this.stream = this.ctx = this.an = null; } };

// Gọi Claude, luôn yêu cầu JSON
const aiErr = e => siteErr(e) || ({ not_granted:T('You have not allowed this app to use Claude for marking.', 'Bạn chưa cho phép ứng dụng dùng Claude để chấm.'), rate_limited:T('Claude is busy or you have reached your limit. Try again in a few minutes.', 'Claude đang bận hoặc đã hết lượt. Thử lại sau vài phút.') })[e && e.code] || T('No result from Claude yet. Your work is saved, so please try again.', 'Chưa nhận được kết quả từ Claude. Bài của bạn vẫn được lưu; hãy thử lại.');
async function aiJSON(prompt, tier = 'default') { await Promise.race([aiReady, new Promise(r => setTimeout(r, 8000))]); if (!AI) throw { code:'none' }; return AI.json(prompt, { modelTier:tier }); }
const grabJSON = t => { const a = t.indexOf('{'), b = t.lastIndexOf('}'); return JSON.parse(t.slice(a, b + 1)); };
const copy = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };
async function saveFile(name, text) { const d = await Promise.race([cap('downloads'), new Promise(r => setTimeout(() => r(null), 3000))]); if (d) { try { await d.save({ filename:name, data:text }); } catch {} return; } const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type:'text/plain;charset=utf-8' })); a.download = name; a.click(); }

// Bảng hành động: nút data-a="tên" data-x="tham số"
const act = {}; document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { if (b.tagName === 'A') e.preventDefault(); act[b.dataset.a]?.(b.dataset.x, b, e); } });
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
act.go = h => go(h);
// ---------- NGƯỜI ĐANG ĐĂNG NHẬP ----------
const myName = () => M.set.name || viewer.name, shown = () => myName() ? H(myName()) : who.uid === 'anon' || key ? T('My work', 'Bài của tôi') : T('My account', 'Tài khoản của tôi');
const face = big => `<i class="face${big ? ' big' : ''}" aria-hidden="true">${myName() ? H([...myName().trim()][0].toUpperCase()) : '<svg viewBox="0 0 24 24" width="60%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.500-7 8-7s8 2 8 7"/></svg>'}</i>`;
function chip() { const e = $('#who'); if (!e) return; e.hidden = !ready; if (ready) { e.innerHTML = `${face()}<span class="${myName() ? '' : 'nn'}">${shown()}</span>`; e.setAttribute('aria-label', 'My account' + (myName() ? ': ' + myName() : '')); } }
act.wipe = async () => { if (!await ask(T('Delete all your data?', 'Xóa toàn bộ dữ liệu của bạn?'), `<p>${T('Your tests, reports, plan, mistakes and recordings will be deleted. This cannot be undone. Download a backup first if you may need them.', 'Mọi bài thi, báo cáo, lộ trình, sổ lỗi và bản ghi âm của bạn sẽ bị xóa. Không khôi phục được. Hãy tải bản sao lưu trước nếu còn cần.')}</p>`, [[T('Delete everything', 'Xóa hết'), 1, 'hot'], [T('Keep', 'Giữ lại'), 0]])) return;
  const bi = M.set.bi; queue.clear(); C = null; for (const k of PARTS) DB[k] = fresh(k); M = DB.main; M.set.bi = bi; for (const k of PARTS) save(k); // ghi bản trống có mốc giờ mới, để máy khác không đẩy bản cũ lên lại
  await recs(who.uid); clearTimeout(timer); for (let i = 0; i < 40 && busy; i++) await wait(250); await push(); render(); if (remote && queue.size) ask(T('Not everything was deleted', 'Chưa xóa được hết'), `<p>${T('Your data on this device is gone, but the copy in your account is still there. Keep this page open and check your connection.', 'Dữ liệu trên máy này đã xóa, nhưng bản lưu trong tài khoản vẫn còn. Hãy giữ trang mở và kiểm tra mạng.')}</p>`, [[T('OK', 'Đã hiểu'), 1, 'p']]); };
act.lang = () => { const on = document.documentElement.dataset.lang !== 'bi'; if (!ready) return setLang(on); M.set.bi = on; setLang(on); save(); if ($('#map')) routeMap(); };
const btn = (a, x, t, c = '') => `<button data-a="${a}" data-x="${H(x)}" class="${c}">${t}</button>`;
const lvChip = (s, l) => `<span class="chip" style="color:var(--${s})">${H(l)}</span>`;
