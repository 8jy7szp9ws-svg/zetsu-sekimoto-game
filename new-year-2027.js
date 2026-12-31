/* Shared January 2027 greeting. No game or quiz state is modified. */
(() => {
  'use strict';
  const now = new Date(Date.now() + 9 * 60 * 60 * 1000);
  // January 1–7, 2027 (Japan time).
  if (now.getUTCFullYear() !== 2027 || now.getUTCMonth() !== 0 || now.getUTCDate() > 7) return;
  const script = document.currentScript;
  if (!script || !document.body || document.getElementById('sekimoto-newyear-2027')) return;
  const imageURL = new URL('new-year-2027.webp', script.src).href;
  const style = document.createElement('style');
  style.textContent = [
    'html.sekimoto-newyear-open,html.sekimoto-newyear-open body{overflow:hidden!important}',
    '#sekimoto-newyear-2027{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;border:2px solid #edcc7a;border-radius:14px;background:#3b0e12;color:#fff5d6;width:max-content;max-width:calc(100% - 24px);max-height:calc(100% - 24px);overflow:hidden;box-shadow:0 0 0 1px #6e2020,0 18px 80px #000a,0 0 44px #f6cd6540;font:600 16px/1.3 system-ui,sans-serif}',
    '#sekimoto-newyear-2027[open]{display:flex;flex-direction:column;align-items:stretch;animation:sekimoto-ny-enter .26s ease-out both}',
    '#sekimoto-newyear-2027::backdrop{background:radial-gradient(ellipse at center,#70231460,#100812e8 76%);backdrop-filter:blur(3px)}',
    '#sekimoto-newyear-2027 .ny-picture{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#f6e7c6;min-height:0}',
    '#sekimoto-newyear-2027 img{display:block;width:auto;height:auto;max-width:100%;max-height:min(74vh,calc(100vh - 76px));max-height:min(74dvh,calc(100dvh - 76px));object-fit:contain;margin:0}',
    '#sekimoto-newyear-2027 .ny-close{box-sizing:border-box;display:block;width:100%;min-height:44px;border:0;border-top:1px solid #c89c53;border-radius:0;margin:0;padding:10px 18px;background:linear-gradient(100deg,#671b23,#a22b2d,#641822);color:#fff2c9;font:700 15px/1.4 system-ui,sans-serif;cursor:pointer;text-align:center;flex-shrink:0}',
    '#sekimoto-newyear-2027 .ny-close:hover{background:#b13236;color:#fff}',
    '#sekimoto-newyear-2027 .ny-close:focus-visible{outline:3px solid #fff3b5;outline-offset:-4px}',
    '#sekimoto-newyear-2027 .ny-confetti{position:absolute;inset:0;overflow:hidden;pointer-events:none}',
    '#sekimoto-newyear-2027 .ny-confetti i{position:absolute;top:-18px;left:var(--x);width:var(--size);height:calc(var(--size) * 1.65);background:var(--color);border-radius:2px;opacity:0;animation:sekimoto-ny-fall var(--duration) var(--delay) ease-in-out 1 both}',
    '#sekimoto-newyear-2027.ny-fallback{z-index:2147483647;box-shadow:0 0 0 100vmax #100812e8}',
    '@keyframes sekimoto-ny-enter{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}',
    '@keyframes sekimoto-ny-fall{0%{transform:translateY(-10px) rotate(0);opacity:0}12%{opacity:.8}75%{opacity:.6}100%{transform:translate(var(--sway),80vh) rotate(320deg);opacity:0}}',
    '@media (prefers-reduced-motion:reduce){#sekimoto-newyear-2027[open]{animation:none}#sekimoto-newyear-2027 .ny-confetti{display:none}}',
    '@media (max-height:500px){#sekimoto-newyear-2027 img{max-height:calc(100vh - 74px);max-height:calc(100dvh - 74px)}}'
  ].join('\n');
  document.head.appendChild(style);

  const modal = document.createElement('dialog');
  modal.id = 'sekimoto-newyear-2027';
  modal.setAttribute('aria-label', '謹賀新年 2027');
  const picture = document.createElement('div');
  picture.className = 'ny-picture';
  const image = document.createElement('img');
  image.alt = '謹賀新年 2027 の年賀画像';
  image.loading = 'eager';
  image.fetchPriority = 'high';
  image.width = 1125;
  image.height = 1398;
  image.src = imageURL;
  const confetti = document.createElement('div');
  confetti.className = 'ny-confetti';
  confetti.setAttribute('aria-hidden', 'true');
  const colors = ['#e4b64a','#fff0c4','#b72f28','#f0d077'];
  for (let i = 0; i < 20; i++) {
    const piece = document.createElement('i');
    // Keep the paper confetti near the side edges, away from the message.
    piece.style.setProperty('--x', (i % 2 ? 89 + Math.random()*10 : Math.random()*10) + '%');
    piece.style.setProperty('--size', (4 + Math.random()*6) + 'px');
    piece.style.setProperty('--color', colors[i % colors.length]);
    piece.style.setProperty('--duration', (2.8 + Math.random()*2.2) + 's');
    piece.style.setProperty('--delay', (Math.random()*1.7) + 's');
    piece.style.setProperty('--sway', ((i%2 ? -1 : 1)*(8 + Math.random()*26)) + 'px');
    confetti.appendChild(piece);
  }
  picture.append(image, confetti);
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'ny-close';
  closeButton.textContent = '閉じる ×';
  closeButton.autofocus = true;
  modal.append(picture, closeButton);
  document.body.appendChild(modal);

  const cleanup = () => {
    document.documentElement.classList.remove('sekimoto-newyear-open');
    document.removeEventListener('keydown', fallbackEscape, true);
    modal.remove();
  };
  const close = () => {
    if (modal.open && typeof modal.close === 'function' && !modal.classList.contains('ny-fallback')) modal.close();
    else cleanup();
  };
  function fallbackEscape(event) {
    if (event.key === 'Escape') { event.preventDefault(); close(); }
  }
  closeButton.addEventListener('click', close);
  modal.addEventListener('close', cleanup, { once:true });
  modal.addEventListener('click', event => {
    if (event.target === modal) close();
  });
  image.addEventListener('error', () => {
    // A failed optional image must not obstruct access to the game.
    close();
  }, { once:true });
  document.documentElement.classList.add('sekimoto-newyear-open');
  try {
    modal.showModal();
  } catch (error) {
    modal.classList.add('ny-fallback');
    modal.setAttribute('open','');
    modal.setAttribute('aria-modal','true');
    document.addEventListener('keydown', fallbackEscape, true);
    closeButton.focus();
  }
})();