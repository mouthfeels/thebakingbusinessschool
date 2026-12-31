// Phone menu: adds a button that opens the site links on small screens.
(function () {
  var nav = document.querySelector('nav');
  var links = nav && nav.querySelector('.nav-links');
  if (!links) return;

  var style = document.createElement('style');
  style.textContent =
    '.menu-btn{display:none;background:none;border:0;padding:10px;cursor:pointer;margin-left:auto;color:#2C1A0E}' +
    '@media (max-width:768px){' +
    '.menu-btn{display:block}' +
    'nav .nav-links.open{display:flex;flex-direction:column;gap:4px;position:absolute;top:100%;left:0;right:0;' +
    'background:#fff;margin:0;padding:8px 5% 20px;border-bottom:1px solid rgba(44,26,14,.12);' +
    'box-shadow:0 12px 24px rgba(44,26,14,.1);max-height:calc(100vh - 80px);overflow-y:auto}' +
    'nav .nav-links.open a{display:block;padding:12px 0;font-size:16px}' +
    'nav .nav-links.open a.nav-cta{text-align:center;margin-top:8px;padding:12px}}';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'menu-btn';
  btn.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  nav.insertBefore(btn, links);
  links.id = links.id || 'site-links';
  btn.setAttribute('aria-controls', links.id);

  function set(open) {
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  set(false);
  btn.addEventListener('click', function () { set(!links.classList.contains('open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) set(false); });
})();
