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
