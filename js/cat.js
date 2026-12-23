// BỘ ĐO THÍCH ỨNG. Năng lực θ nằm trên thang 0..6 (A0..C2). Mô hình Rasch có tính tới khả năng đoán mò:
// và khả năng lỡ sai câu dễ: xác suất đúng = c + (d − c) / (1 + e^(−a(θ − b))), c = 0,2, d = 0,95. Câu của cấp k có độ khó b = k − 0,5, tức ranh giới dưới của cấp đó.
// Độ khó do người soạn gán theo khung CEFR, chưa hiệu chỉnh bằng dữ liệu thí sinh thật, nên báo cáo luôn kèm khoảng dao động.
globalThis.CAT = (() => {
  const LV = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'], GRID = Array.from({ length:91 }, (_, i) => -1.2 + i * .1), C = .2, D = .95;
  const RULE = { G:{ a:1.5, min:12, max:18, se:.46, sd:2 }, V:{ a:1.5, min:12, max:18, se:.46, sd:1.5 }, R:{ a:1.3, min:3, max:4, se:.46, sd:1.4 }, L:{ a:1.3, min:3, max:4, se:.46, sd:1.4 } };
  const p = (th, b, a) => C + (D - C) / (1 + Math.exp(-a * (th - b)));
  // ước lượng Bayes: res = [[cấp, đúng?], ...], m = điểm xuất phát
  function est(res, a, m = 2.8, sd = 2) { let sw = 0, s1 = 0, s2 = 0; for (const th of GRID) { let w = Math.exp(-((th - m) ** 2) / (2 * sd * sd)); for (const [k, x] of res) { const q = p(th, k - .5, a); w *= x ? q : 1 - q; } sw += w; s1 += w * th; s2 += w * th * th; } const th = s1 / sw; return { th, se:Math.sqrt(Math.max(1e-6, s2 / sw - th * th)) }; }
  const lv = th => Math.max(0, Math.min(6, Math.round(th))), name = th => LV[lv(th)];
  const info = (th, k, a) => { const q = p(th, k - .5, a), z = (q - C) * (D - q) / (D - C); return a * a * z * z / (q * (1 - q)); };
  // chọn câu cho nhiều thông tin nhất ở mức hiện tại; tránh lặp chủ điểm vừa hỏi và câu đã gặp ở lần thi trước
  function next(bank, used, seen, th, a, rnd = Math.random) { const tags = used.slice(-4).map(i => bank[i][1]), out = [];
    for (let i = 0; i < bank.length; i++) if (!used.includes(i)) out.push([info(th, bank[i][0], a) * (tags.includes(bank[i][1]) ? .6 : 1) * (seen.includes(i) ? .3 : 1) * (.9 + rnd() * .2), i]);
    return out.sort((x, y) => y[0] - x[0])[0]?.[1]; }
  // chọn bài đọc / nghe có cấp gần nhất
  function nextSet(bank, used, seen, th, rnd = Math.random) { return bank.map((t, i) => [Math.abs(t[1] - .25 - th) + (seen.includes(t[0]) ? .45 : 0) + rnd() * .1, i]).filter(([, i]) => !used.includes(bank[i][0])).sort((x, y) => x[0] - y[0])[0]?.[1]; }
  const stop = (k, n, se) => { const r = RULE[k]; return n >= r.max || n >= r.min && se <= r.se; };
  // khoảng dao động (khoảng 80%): tên hai cấp ở hai đầu
  const band = (th, se) => [lv(th - 1.28 * se), lv(th + 1.28 * se)];
  // giờ học tích lũy từ 0 theo Cambridge English (điểm giữa khoảng công bố); A0 là ước tính nội bộ
  const HOURS = [35, 95, 190, 375, 550, 750, 1100];
  const hoursAt = th => { const x = Math.max(0, Math.min(6, th)), i = Math.min(5, Math.floor(x)); return HOURS[i] + (HOURS[i + 1] - HOURS[i]) * (x - i); };
  return { LV, RULE, C, est, lv, name, info, next, nextSet, stop, band, HOURS, hoursAt, p };
})();
