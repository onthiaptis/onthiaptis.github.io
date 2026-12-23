// SONG NGỮ. Tiếng Anh luôn là chính; tiếng Việt là dòng phụ, chỉ hiện khi <html data-lang="bi">.
// T('English {0}', 'Tiếng Việt {0}', x) → đối tượng tự in ra HTML hai lớp. x có thể là chữ, số hoặc một T khác.
globalThis.Tx = class { constructor(en, vi) { this.en = en; this.vi = vi; }
  toString() { return `<span class="x2">${this.en}<span class="vi" lang="vi">${this.vi}</span></span>`; }
  replace(a, b) { return new Tx(this.en.replace(a, b), this.vi.replace(a, b)); }
  toLowerCase() { return new Tx(this.en.toLowerCase(), this.vi.toLowerCase()); } };
globalThis.T = (en, vi, ...a) => { const f = (s, k) => String(s).replace(/\{(\d+)\}/g, (_, i) => { const x = a[i]; return x instanceof Tx ? x[k] : x ?? ''; }); return new Tx(f(en, 'en'), f(vi, 'vi')); };
// nối danh sách mà vẫn giữ hai ngôn ngữ tách nhau
globalThis.J = (list, sep) => { const p = k => list.map(x => x instanceof Tx ? x[k] : x).join(sep); return new Tx(p('en'), p('vi')); };
