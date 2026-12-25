// 公開サイトでは、動画・地図・予定表をページ内に表示する。プレビューではリンクのまま。
{
  const live = location.hostname.endsWith('github.io') || ['localhost', '127.0.0.1'].includes(location.hostname);
  const frame = (src, title) => {
    const f = document.createElement('iframe');
    f.src = src; f.title = title; f.loading = 'lazy'; f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    return f;
  };
  if (live) {
    for (const a of document.querySelectorAll('.yt')) {
      const f = frame('https://www.youtube-nocookie.com/embed/' + a.dataset.id, 'YouTube');
      f.className = 'yt'; a.replaceWith(f);
    }
    for (const d of document.querySelectorAll('.embed')) {
      const a = d.querySelector('a');
      d.replaceChildren(frame(d.dataset.src, d.dataset.title));
      if (a) { const p = document.createElement('p'); p.append(a); d.after(p); }
    }
  }
}
// bib：押すと BibTeX をコピーする
document.addEventListener('click', async (e) => {
  const b = e.target.closest('.bib');
  if (!b) return;
  const text = b.dataset.bib;
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const t = document.createElement('textarea');
    t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch {}
    t.remove(); b.focus();
  }
  const en = document.documentElement.lang === 'en';
  let s = b.parentNode.querySelector('.copied');
  if (!s) { s = document.createElement('span'); s.className = 'copied'; s.setAttribute('role', 'status'); b.parentNode.append(s); }
  s.textContent = ok ? (en ? 'Copied' : 'コピーしました') : (en ? 'Could not copy' : 'コピーできませんでした');
  clearTimeout(s.timer); s.timer = setTimeout(() => s.remove(), 2000);
});
