// BỘ MÁY: chấm điểm, ước lượng CEFR, lập và điều chỉnh lộ trình 20 ngày. Không đụng tới giao diện, chạy được trong Node để kiểm thử.
globalThis.E = (() => {
  const SK = ['G','V','R','L','W','S'];
  const NAME = { G:'Grammar', V:'Vocabulary', R:'Reading', L:'Listening', W:'Writing', S:'Speaking' };
  // Mốc 0–50 của R, L, W, S (vào A1, A2, B1, B2, C): British Council, Aptis Scoring System v2.1 (Aptis General). G và V: mốc nội bộ, vì Aptis không cấp CEFR cho phần Core.
  const CUT = { G:[8,16,26,38], V:[8,16,26,38], R:[8,16,26,38,46], L:[8,16,24,34,42], S:[4,16,26,41,48], W:[6,18,26,40,48] };
  const LV = ['A0','A1','A2','B1','B2','C'];
  const MAX = { W:[3,5,5,6], S:[5,5,5,6] };
  const PASS = .6;
  const levelOf = (s, x) => LV[CUT[s].filter(c => x >= c).length];
  const lvN = l => LV.indexOf(l);

  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  function shuffle(a, seed) { const r = a.slice(); let x = hash(seed) || 1; for (let i = r.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }

  // Trải phẳng một đề thành danh sách câu có đáp án
  function items(t) {
    const o = [];
    t.grammar.forEach((g, i) => o.push({ id:'G' + i, s:'G', lvl:g[0], tag:g[1], q:g[2], right:g[3][0] }));
    t.vocab.forEach((v, a) => v.items.forEach((w, i) => o.push({ id:`V${a}-${i}`, s:'V', lvl:w[0], tag:v.type, q:w[1], right:w[2] })));
    const R = t.reading, L = t.listening;
    R.p1.items.forEach((x, i) => o.push({ id:'R1-' + i, s:'R', part:1, lvl:x[2], tag:x[3], q:x[0], right:x[1][0] }));
    R.p2.forEach((x, a) => { for (let i = 1; i < 6; i++) o.push({ id:`R2-${a}-${i}`, s:'R', part:2, lvl:x.lvl, tag:'cohesion', q:x.title + ', sentence ' + (i + 1), right:i, order:a }); });
    R.p3.qs.forEach((x, i) => o.push({ id:'R3-' + i, s:'R', part:3, lvl:x[2], tag:x[3], q:x[0], right:x[1], show:R.p3.people[x[1]][0] }));
    R.p4.paras.forEach((x, i) => o.push({ id:'R4-' + i, s:'R', part:4, lvl:R.p4.lvl, tag:R.p4.skill, q:T('Paragraph {0}', 'Đoạn {0}', i + 1), right:i, show:R.p4.heads[i] }));
    L.p1.forEach((x, i) => o.push({ id:'L1-' + i, s:'L', part:1, lvl:x.lvl, tag:x.sk, q:x.q, right:x.o[0] }));
    L.p2.ans.forEach((x, i) => o.push({ id:'L2-' + i, s:'L', part:2, lvl:L.p2.lvl, tag:L.p2.sk, q:T('Speaker {0}', 'Người nói {0}', 'ABCD'[i]), right:x, show:L.p2.info[x] }));
    L.p3.st.forEach((x, i) => o.push({ id:'L3-' + i, s:'L', part:3, lvl:L.p3.lvl, tag:L.p3.sk, q:x[0], right:x[1] }));
    L.p4.forEach((m, a) => m.qs.forEach((x, i) => o.push({ id:`L4-${a}-${i}`, s:'L', part:4, lvl:m.lvl, tag:x[2], q:x[0], right:x[1][0] })));
    return o;
  }
  // Câu sắp xếp: tính đúng khi câu đứng ngay sau đúng câu liền trước (thứ tự tương đối), để một lỗi không làm mất toàn bộ điểm
  function isRight(it, ans) {
    if (it.order !== undefined) { const seq = [0, ...(ans['R2-' + it.order] || [])]; const p = seq.indexOf(it.right); return p > 0 && seq[p - 1] === it.right - 1; }
    return ans[it.id] !== undefined && ans[it.id] === it.right;
  }

  // CEFR theo mức làm chủ từng dải A2 / B1 / B2, không theo tổng điểm thô (đoán mò câu 3 lựa chọn vẫn được khoảng 33%)
  function fromBands(s, b) {
    const p = k => b[k] && b[k][1] ? b[k][0] / b[k][1] : 0, a2 = p('A2'), b1 = p('B1'), b2 = p('B2');
    let l = 1;
    if (a2 >= PASS || (a2 >= .5 && b1 >= PASS)) { l = 2; if (b1 >= PASS || (b1 >= .5 && b2 >= PASS)) { l = 3; if (b2 >= PASS) l = 4; } }
    const next = l < 4 ? [a2, b1, b2][l - 1] / PASS : (b2 - PASS) / (1 - PASS);
    const lo = CUT[s][l - 1], hi = l < 4 ? CUT[s][l] : 50, top = l === 4 && CUT[s][4];
    const f = Math.max(0, Math.min(l < 4 ? .95 : 1, next));
    // vào C khi đúng từ 90% câu B2 (f = 0,75), như Aptis General: đề chỉ tới B2, điểm gần tuyệt đối thì xếp C
    const score = Math.round((l === 1 && a2 === 0 ? CUT[s][0] / 2 : top ? (f < .75 ? lo + f / .75 * (top - .5 - lo) : top + (f - .75) / .25 * (50 - top)) : lo + f * (hi - lo)) * 10) / 10;
    const near = [a2, b1, b2].slice(Math.max(0, l - 2), l).some(x => Math.abs(x - PASS) <= .1);
    return { score, level:levelOf(s, score), bands:b, near, strong:l === 4 && b2 >= .9 };
  }
  function scoreObjective(t, ans) {
    const its = items(t), sk = {}, tags = {}, wrong = [], right = [];
    for (const it of its) {
      const ok = isRight(it, ans), b = ((sk[it.s] ||= { A2:[0, 0], B1:[0, 0], B2:[0, 0] })[it.lvl]);
      b[1]++; if (ok) b[0]++;
      const g = (tags[it.s + ':' + it.tag] ||= [0, 0]); g[1]++; if (ok) g[0]++;
      (ok ? right : wrong).push(it.id);
    }
    const out = {}; for (const s in sk) { out[s] = fromBands(s, sk[s]); out[s].c = Object.values(sk[s]).reduce((a, x) => a + x[0], 0); out[s].n = Object.values(sk[s]).reduce((a, x) => a + x[1], 0); }
    return { skills:out, tags, wrong, right };
  }
  // ---------- Writing và Speaking: từ điểm bốn phần tới thang 0–50 ----------
  // Mỗi điểm của mỗi phần ứng với một khoảng trình độ trong thang chấm công khai (ví dụ phần 4 đạt 3 là B2.1). TH là các ranh giới đó, trên thước 0 = A0 … 4 = B2, 5 = C1.
  // Trình độ được ước lượng sao cho khớp nhất với cả bốn phần, nên phần khó tự nhiên có trọng lượng lớn hơn khi phân biệt B1, B2, C. Công thức đổi điểm của Aptis không được công bố, đây là cách tính của ứng dụng.
  const A2T = [.5, 1, 1.5, 2, 2.5], B1T = [1.5, 2, 2.5, 3, 3.5], B2T = [2.5, 3, 3.5, 4, 4.5, 5.5], TH = { W:[[.5, 1, 1.5], A2T, B1T, B2T], S:[A2T, B1T, B1T, B2T] }, NOISE = .6;
  // điểm mong đợi của một phần ở trình độ x: tăng đều giữa các ranh giới, đứng lại ở hai đầu
  const expect = (b, x) => { const n = b.length; if (x <= b[0]) return Math.max(0, .5 - (b[0] - x)); if (x >= b[n - 1]) return Math.min(n, n - .5 + (x - b[n - 1])); let i = 0; while (x > b[i + 1]) i++; return i + .5 + (x - b[i]) / (b[i + 1] - b[i]); };
  const toScore = (s, x) => { const c = CUT[s], X = [0, .5, 1.5, 2.5, 3.5, 4.5, 6], Y = [0, ...c, 50]; let i = 0; while (i < 5 && x > X[i + 1]) i++; return Math.max(0, Math.min(50, Y[i] + (Y[i + 1] - Y[i]) * (x - X[i]) / (X[i + 1] - X[i]))); };
  function scoreProductive(s, parts) {
    const b = parts.map((x, i) => Math.max(0, Math.min(MAX[s][i], +x || 0))); let sw = 0, sx = 0, sxx = 0;
    for (let x = 0; x <= 6.001; x += .02) { let e = 0; for (let i = 0; i < 4; i++) e += (b[i] - expect(TH[s][i], x)) ** 2; const w = Math.exp(-e / 2 / NOISE / NOISE); sw += w; sx += w * x; sxx += w * x * x; }
    const th = b.every(x => x === 0) ? 0 : sw > 0 ? sx / sw : 0, sd = sw > 0 ? Math.sqrt(Math.max(0, sxx / sw - (sx / sw) ** 2)) : .5, score = Math.round(toScore(s, th) * 10) / 10;
    return { score, level:levelOf(s, score), parts, th:Math.round(th * 100) / 100, sd:Math.round(sd * 100) / 100, near:[.5, 1.5, 2.5, 3.5, 4.5].some(c => Math.abs(c - th) <= .25) };
  }
  const SEM = 2;
  // Quy tắc sát mốc của Aptis: kỹ năng nằm sát ngay dưới mốc thì điểm Grammar và Vocabulary quyết định có được lên bậc trên không.
  // Aptis dùng sai số chuẩn của từng phần thi; ở đây lấy SEM = 2 điểm và coi Core "mạnh" khi trung bình G và V đạt mốc của bậc trên.
  function place(p) {
    const core = p.G && p.V ? (p.G.score + p.V.score) / 2 : null, C = [...CUT.G, 46];
    for (const s of ['R', 'L', 'W', 'S']) if (p[s]) { const i = lvN(levelOf(s, p[s].score)), up = CUT[s][i]; delete p[s].core; p[s].level = LV[i]; if (core !== null && i > 0 && up !== undefined && up - p[s].score <= SEM && core >= C[i]) { p[s].level = LV[i + 1]; p[s].core = Math.round(core); } }
    for (const s of ['G', 'V']) if (p[s]) p[s].level = levelOf(s, p[s].score); return p;
  }
  // CEFR tổng: trung bình làm tròn của 4 kỹ năng (cách Aptis công bố). Core không tính vào.
  const lvOf = (s, x) => x.level && LV.includes(x.level) ? x.level : levelOf(s, x.score);
  function overall(p) { const k = ['R','L','W','S']; if (k.some(s => !p[s])) return null; return LV[Math.round(k.reduce((a, s) => a + lvN(lvOf(s, p[s])), 0) / 4)]; }

  const gap = (s, x) => Math.max(0, CUT[s][3] - x);
  function weights(prof) {
    const w = {}; let sum = 0;
    for (const s of SK) { const x = prof[s] ? prof[s].score : null; w[s] = x === null ? .8 : .3 + 2.6 * Math.pow(gap(s, x) / CUT[s][3], 1.15); sum += w[s]; }
    for (const s of SK) w[s] /= sum;
    // mọi kỹ năng giữ tối thiểu 7% để không bị mai một
    let lack = 0, rich = 0; for (const s of SK) { if (w[s] < .07) lack += .07 - w[s]; else rich += w[s] - .07; }
    for (const s of SK) w[s] = w[s] < .07 ? .07 : w[s] - lack * (w[s] - .07) / (rich || 1);
    // trần 36% để không dồn cả ngày vào một kỹ năng
    const top = SK.reduce((a, b) => w[b] > w[a] ? b : a);
    if (w[top] > .36) { const ex = w[top] - .36, o = 1 - w[top]; for (const s of SK) if (s !== top) w[s] += ex * w[s] / o; w[top] = .36; }
    return w;
  }
  const tagRate = (tags, k) => { const t = tags[k]; return t && t[1] ? t[0] / t[1] : null; };
  const PHASE = d => d <= 5 ? T('Foundations', 'Nền tảng') : d <= 9 ? T('Building', 'Mở rộng') : d === 10 ? T('Mock A', 'Thi thử A') : d <= 15 ? T('Up to B2', 'Lên B2') : d <= 18 ? T('Test tactics', 'Chiến thuật thi') : d === 19 ? T('Final review', 'Tổng ôn') : T('Mock B', 'Thi thử B');
  // Cấp độ nội dung tăng dần từ trình độ hiện tại tới B2 vào khoảng ngày 9
  function dayLevel(s, prof, d) { const cur = prof[s] ? Math.max(2, Math.min(4, lvN(levelOf(s, prof[s].score)))) : 3; return LV[Math.min(4, Math.max(cur, Math.round(cur + (4 - cur) * Math.min(1, (d - 1) / 8))))]; }

  /* ctx: { prof, tags, minutes, from, prev, used } → 20 ngày; mỗi ngày gồm các khối học */
  function buildPlan(ctx) {
    const { prof = {}, tags = {}, minutes = 120, from = 1, prev = [] } = ctx, B = globalThis;
    const w = weights(prof), days = prev.slice(0, from - 1), credit = {}, seen = { gram:{}, vocab:{}, item:{} };
    SK.forEach(s => credit[s] = 0);
    for (const d of days) for (const b of d.blocks) for (const x of b.items) { if (x.k === 'gram') (seen.gram[x.id] ||= []).push(d.d); else if (x.k === 'vocab') seen.vocab[x.id + x.half] = 1; else if (x.id) seen.item[x.id] = (seen.item[x.id] || 0) + 1; }
    const weakG = Object.keys(B.GRAMMAR).map((k, i) => { const r = tagRate(tags, 'G:' + k), n = (tags['G:' + k] || [0, 0])[1]; return { k, r, i, lv:lvN(B.GRAMMAR[k].lvl), pr:r === null ? .45 : (1 - r) + (n > 1 && r < .5 ? .1 : 0) }; });
    const curG = prof.G ? lvN(levelOf('G', prof.G.score)) : 3;
    // chủ điểm cao hơn trình độ hiện tại từ hai bậc trở lên được lùi lại, để học nền trước
    weakG.forEach(x => x.pr -= .35 * Math.max(0, x.lv - curG - 1));
    // sai nhiều học trước; trong nhóm bằng nhau, chủ điểm gần trình độ hiện tại đi trước
    weakG.sort((a, b) => (b.pr - a.pr) || Math.abs(a.lv - curG) - Math.abs(b.lv - curG) || a.lv - b.lv || a.i - b.i);
    const isWeak = k => { const r = tagRate(tags, 'G:' + k); return r === null || r < .75; };
    const heavy = s => prof[s] && gap(s, prof[s].score) / CUT[s][3] >= .25;
    const least = (pool, lvl) => { const t = lvN(lvl); return pool.slice().sort((a, b) => (seen.item[a.id] || 0) - (seen.item[b.id] || 0) || Math.abs(lvN(a.lvl) - t) - Math.abs(lvN(b.lvl) - t) || lvN(a.lvl) - lvN(b.lvl))[0]; };
    const take = x => { seen.item[x.id] = (seen.item[x.id] || 0) + 1; return x.id; };
    const vThemes = Object.keys(B.VOCAB), vHalves = [0, 1].flatMap(h => vThemes.map(t => [t, h]));

    function fill(s, min, d) {
      const lvl = dayLevel(s, prof, d), it = [];
      if (s === 'G') {
        const n = Math.max(1, Math.round(min / 20));
        const due = Object.keys(seen.gram).filter(k => { const l = seen.gram[k], last = l[l.length - 1]; return isWeak(k) && d - last >= (l.length === 1 ? 3 : 5) && l.length < 3; });
        if (due.length && n > 1) { const k = due[0]; seen.gram[k].push(d); it.push({ k:'gram', id:k, mode:'recheck' }); }
        while (it.length < n) { const nx = weakG.find(x => !seen.gram[x.k]); if (nx) { seen.gram[nx.k] = [d]; it.push({ k:'gram', id:nx.k, mode:'learn' }); } else { const k = due.find(q => !it.some(z => z.id === q)) || weakG.find(q => !it.some(z => z.id === q.k)).k; seen.gram[k].push(d); it.push({ k:'gram', id:k, mode:'recheck' }); } }
        if (heavy('G')) it.push({ k:'ai', s:'G', id:'ai-G-' + d, lvl, topic:it[it.length - 1].id });
      } else if (s === 'V') {
        it.push({ k:'srs' });
        const halves = min >= 25 ? 2 : min >= 15 ? 1 : (d % 2);
        for (let i = 0; i < halves; i++) { const h = vHalves.find(([t, q]) => !seen.vocab[t + q]); if (h) { seen.vocab[h[0] + h[1]] = 1; it.push({ k:'vocab', id:h[0], half:h[1] }); } }
        if (heavy('V') && min >= 20) it.push({ k:'colloc', id:'col-' + d });
      } else if (s === 'R') {
        const n = Math.max(1, Math.round(min / 13));
        for (let i = 0; i < n; i++) { const x = least(B.PRACTICE.reading, lvl); if (seen.item[x.id]) it.push({ k:'ai', s:'R', id:`ai-R-${d}-${i}`, lvl }); else it.push({ k:'read', id:take(x) }); }
      } else if (s === 'L') {
        // thời lượng ước tính: chép chính tả 3 phút, bài ngắn 6 phút, bài dài 12 phút (nghe 2 lượt, trả lời, đọc theo lời)
        const LS = B.PRACTICE.listening, short = LS.filter(x => !x.long), long = LS.filter(x => x.long && !seen.item[x.id]), nd = Math.max(1, Math.round(min / 15)); let left = min - nd * 3;
        if (left >= 16 && long.length) { it.push({ k:'listen', id:take(least(long, lvl)) }); left -= 12; }
        do { it.push({ k:'listen', id:take(least(short, lvl)) }); left -= 6; } while (left >= 4);
        const dp = B.PRACTICE.dictation.map(x => ({ id:x[0], lvl:x[1] })); for (let i = 0; i < nd; i++) it.push({ k:'dict', id:take(least(dp, lvl)) });
      } else if (s === 'W') {
        const n = Math.max(1, Math.round(min / 30)); for (let i = 0; i < n; i++) it.push({ k:'write', id:take(least(B.PRACTICE.writing, i ? lvl : d > 5 ? 'B2' : lvl)) });
      } else {
        const n = Math.max(1, Math.round(min / (heavy('S') ? 16 : 11))); for (let i = 0; i < n; i++) it.push({ k:'speak', id:take(least(B.PRACTICE.speaking, lvl)), turns:heavy('S') ? 2 : 1 });
      }
      return it;
    }
    for (let d = from; d <= 20; d++) {
      if (d === 10 || d === 20) { days.push({ d, min:162, blocks:[{ s:'T', min:162, items:[{ k:'test', id:d === 10 ? 'mockA' : 'mockB' }] }] }); continue; }
      let M = minutes; const blocks = [];
      const review = d === 5 || d === 15 || d === 19;
      if (review) { const m = d === 19 ? Math.round(M / 2 / 5) * 5 : 20; blocks.push({ s:'X', min:m, items:[{ k:'errors', id:'err-' + d }, ...(d === 19 ? [{ k:'tips', id:'tips' }] : [])] }); M -= m; }
      SK.forEach(s => credit[s] += w[s] * M);
      const nB = M < 50 ? 2 : M < 90 ? 3 : M < 150 ? 4 : 5;
      // từ vựng luôn có mặt mỗi ngày vì ôn ngắt quãng cần đều đặn
      const pick = ['V', ...SK.filter(s => s !== 'V').sort((a, b) => credit[b] - credit[a])].slice(0, nB);
      const vm = Math.max(10, Math.min(Math.round(Math.max(credit.V, 10) / 5) * 5, Math.round(M * .4 / 5) * 5));
      const rest = pick.slice(1), tot = rest.reduce((a, s) => a + Math.max(credit[s], 5), 0), mins = { V:vm }; let left = M - vm;
      rest.forEach((s, i) => { const x = i === rest.length - 1 ? left : Math.min(left - 10 * (rest.length - 1 - i), Math.max(10, Math.round((M - vm) * Math.max(credit[s], 5) / tot / 5) * 5)); mins[s] = x; left -= x; });
      for (const s of SK) if (mins[s]) { credit[s] -= mins[s]; blocks.push({ s, min:mins[s], items:fill(s, mins[s], d) }); }
      days.push({ d, min:minutes, blocks });
    }
    return { days, weights:w };
  }
  const share = plan => { const m = {}; let t = 0; SK.forEach(s => m[s] = 0); for (const d of plan.days || plan) for (const b of d.blocks) if (m[b.s] !== undefined) { m[b.s] += b.min; t += b.min; } return { m, t }; };

  // Cập nhật ước lượng sau mỗi lượt luyện: đúng câu khó kéo lên, sai câu dễ kéo xuống
  function learn(prof, s, lvl, ok, k = .04) { const p = prof[s]; if (!p) return; const v = CUT[s][lvN(lvl) - 1] + (ok ? 7 : -5); if (ok ? v > p.score : v < p.score) p.score = Math.round((p.score + k * (v - p.score)) * 100) / 100; p.level = levelOf(s, p.score); }
  function blend(prof, s, x, k) { const p = prof[s]; prof[s] = { ...(p || {}), score:Math.round((p ? p.score * (1 - k) + x * k : x) * 10) / 10 }; prof[s].level = levelOf(s, prof[s].score); }

  // Lặp lại ngắt quãng: hộp 0..5
  const STEP = [0, 1, 2, 4, 7, 14];
  function srs(card, ok, today) { const c = card || { box:0, n:0 }; c.box = ok ? Math.min(5, c.box + 1) : Math.max(0, Math.min(1, c.box - 1)); c.n++; c.due = today + (ok ? STEP[c.box] : 1); return c; }

  function readiness(prof) {
    const k = ['R','L','W','S'].filter(s => prof[s]); if (k.length < 4) return null;
    const g = k.map(s => [s, gap(s, prof[s].score)]), avg = g.reduce((a, x) => a + x[1], 0) / 4, big = Math.max(...g.map(x => x[1]));
    return { gaps:g, avg, label:avg === 0 ? T('Already at B2', 'Đã ở mức B2') : avg <= 4 && big <= 10 ? T('Close to B2', 'Gần B2') : avg <= 11 ? T('Possible with full study', 'Khả thi nếu học đủ') : T('Not realistic in 20 days', 'Chưa thực tế trong 20 ngày') };
  }
  // Quy band của một phần Writing/Speaking lẻ sang thang 0–50 khi luyện tập
  const BAND = { W2:[3,8,13,19,24,28], W3:[3,19,23,28,34,42], W4:[15,28,34,41,45,48,50], S1:[3,6,12,18,23,28], S2:[3,17,21,28,35,43], S3:[3,17,21,28,35,43], S4:[15,28,35,42,45,48,50] };
  function learnBand(prof, s, part, band) { const t = BAND[s + part]; if (!t || !prof[s]) return; const v = t[Math.max(0, Math.min(t.length - 1, Math.round(band)))]; if (band >= t.length - 1 && v < prof[s].score) return; blend(prof, s, v, .15); }
  const wc = t => (String(t || '').trim().match(/[^\s]+/g) || []).length;
  return { SK, NAME, CUT, LV, MAX, PASS, TH, SEM, expect, toScore, place, lvOf, levelOf, lvN, hash, shuffle, items, isRight, fromBands, scoreObjective, scoreProductive, overall, gap, weights, buildPlan, share, dayLevel, learn, blend, srs, BAND, learnBand, readiness, wc, tagRate, PHASE };
})();
