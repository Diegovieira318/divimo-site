/* ProfileCard (React Bits, JS-CSS) portado para JavaScript puro, sem React. */
(function (global) {
  var THEMES = {
    dark: {'--pc-frame':'rgba(38, 35, 46, 0.66)','--pc-frame-edge':'rgba(255, 255, 255, 0.08)','--pc-frame-highlight':'rgba(255, 255, 255, 0.07)','--pc-frame-shadow':'0 22px 44px -20px rgba(0, 0, 0, 0.8), 0 6px 16px -8px rgba(0, 0, 0, 0.5)','--pc-tile':'linear-gradient(180deg, #3a3644 0%, #27242f 100%)','--pc-tile-edge':'rgba(255, 255, 255, 0.07)','--pc-tile-highlight':'rgba(255, 255, 255, 0.12)','--pc-tile-shadow':'0 4px 10px -4px rgba(0, 0, 0, 0.7)','--pc-ink':'#f4f4f5','--pc-muted':'rgba(244, 244, 245, 0.6)','--pc-hover':'brightness(1.12)','--pc-press':'brightness(0.8)','--pc-shade':'rgba(0, 0, 0, 0.4)'},
    light: {'--pc-frame':'rgba(240, 240, 243, 0.8)','--pc-frame-edge':'rgba(24, 24, 27, 0.07)','--pc-frame-highlight':'rgba(255, 255, 255, 0.95)','--pc-frame-shadow':'0 22px 44px -22px rgba(24, 24, 27, 0.3), 0 6px 16px -10px rgba(24, 24, 27, 0.16)','--pc-tile':'linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)','--pc-tile-edge':'rgba(24, 24, 27, 0.08)','--pc-tile-highlight':'rgba(255, 255, 255, 1)','--pc-tile-shadow':'0 4px 10px -5px rgba(24, 24, 27, 0.25)','--pc-ink':'#27272a','--pc-muted':'rgba(39, 39, 42, 0.6)','--pc-hover':'brightness(0.97)','--pc-press':'brightness(0.92)','--pc-shade':'rgba(24, 24, 27, 0.14)'}
  };
  var FOILS = {
    dark: {'--pc-blend':'color-dodge','--pc-holo-filter':'hue-rotate(0deg)','--pc-sheen':'rgba(255, 255, 255, 0.16)'},
    light: {'--pc-blend':'multiply','--pc-holo-filter':'invert(1) hue-rotate(180deg)','--pc-sheen':'rgba(255, 255, 255, 0)'}
  };
  var GRAIN = 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'><filter id='g' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0.55 0 0 0 -0.24 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#g)'/></svg>") + '")';
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  function mount(root, o) {
    o = Object.assign({ avatarUrl:'', name:'', title:'', handle:'', status:'', statusColor:'#22c55e', contactText:'Contact', contactHref:'', showUserInfo:true, theme:'dark', radius:16, holo:0.8, glare:0.5, enableTilt:true, tiltStrength:12, parallax:8, intro:true }, o || {});
    var palette = o.theme === 'light' ? 'light' : 'dark';
    var vars = Object.assign({}, THEMES[palette], FOILS[palette], {
      '--pc-radius': Math.max(0, o.radius) + 'px', '--pc-backdrop': 'var(--pc-tile)',
      '--pc-holo': clamp(o.holo, 0, 1), '--pc-glare': clamp(o.glare, 0, 1),
      '--pc-parallax': Math.max(0, o.parallax) + 'px', '--pc-status': o.statusColor, '--pc-grain': GRAIN,
      '--pc-pattern': o.iconUrl ? 'url("' + o.iconUrl + '")' : 'linear-gradient(#000, #000)',
      '--pc-pattern-size': o.iconUrl ? '180% auto' : '100% 100%',
      '--pc-holo-gain': o.iconUrl ? 1.25 : 0.75, '--pc-holo-detail': o.iconUrl && palette === 'dark' ? 1 : 0
    });
    root.classList.add('profile-card');
    Object.keys(vars).forEach(function (k) { root.style.setProperty(k, vars[k]); });
    var btn = '';
    if (o.contactText) {
      var icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
      btn = o.contactHref
        ? '<a class="profile-card__contact" href="' + esc(o.contactHref) + '" style="text-decoration:none">' + icon + esc(o.contactText) + '</a>'
        : '<button type="button" class="profile-card__contact">' + icon + esc(o.contactText) + '</button>';
    }
    root.innerHTML =
      '<div class="profile-card__body"><div class="profile-card__tile">' +
        '<span class="profile-card__sheen"></span><span class="profile-card__holo"><span class="profile-card__holo-glow"></span><span class="profile-card__holo-shift"></span></span>' +
        (o.avatarUrl ? '<img class="profile-card__photo" src="' + esc(o.avatarUrl) + '" alt="' + esc(o.name) + '" loading="lazy" draggable="false">' : '') +
        ((o.name || o.title) ? '<span class="profile-card__scrim"></span><div class="profile-card__info">' + (o.name ? '<h3 class="profile-card__name">' + esc(o.name) + '</h3>' : '') + (o.title ? '<p class="profile-card__title">' + esc(o.title) + '</p>' : '') + '</div>' : '') +
        '<span class="profile-card__tile-rim"></span></div>' +
        (o.showUserInfo ? '<div class="profile-card__footer"><div class="profile-card__meta">' + (o.handle ? '<span class="profile-card__handle">' + esc(o.handle) + '</span>' : '') + (o.status ? '<span class="profile-card__status">' + esc(o.status) + '</span>' : '') + '</div>' + btn + '</div>' : '') +
        '<span class="profile-card__glare"></span><span class="profile-card__shade"></span><span class="profile-card__rim"></span></div>';

    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var size = { width: root.offsetWidth, height: root.offsetHeight };
    var x = { p: 0, v: 0, target: 0 }, y = { p: 0, v: 0, target: 0 }, light = { p: 0, target: 0 };
    var raf = 0, last = 0, slowUntil = 0, touchId = null;
    function write() {
      var angle = o.enableTilt && !reduced ? o.tiltStrength : 0, tilt = Math.min(1, Math.hypot(x.p, y.p)), s = root.style;
      s.setProperty('--pc-light-x', ((x.p + 1) * 0.5 * size.width).toFixed(1) + 'px');
      s.setProperty('--pc-light-y', ((y.p + 1) * 0.5 * size.height).toFixed(1) + 'px');
      s.setProperty('--pc-pointer-x', ((x.p + 1) * 50).toFixed(2) + '%');
      s.setProperty('--pc-pointer-y', ((y.p + 1) * 50).toFixed(2) + '%');
      s.setProperty('--pc-band-x', (50 + x.p * 15).toFixed(2) + '%');
      s.setProperty('--pc-band-y', (50 + y.p * 15).toFixed(2) + '%');
      s.setProperty('--pc-rotate-x', (y.p * angle).toFixed(3) + 'deg');
      s.setProperty('--pc-rotate-y', (-x.p * angle).toFixed(3) + 'deg');
      s.setProperty('--pc-shift-x', (x.p * (reduced ? 0 : o.parallax)).toFixed(2) + 'px');
      s.setProperty('--pc-shift-y', (y.p * (reduced ? 0 : o.parallax)).toFixed(2) + 'px');
      s.setProperty('--pc-reach', tilt.toFixed(4));
      s.setProperty('--pc-tilt', (tilt * light.p).toFixed(4));
      s.setProperty('--pc-active', light.p.toFixed(4));
    }
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
      var slow = now < slowUntil, k = slow ? 24 : 120, d = slow ? 9 : 16;
      var steps = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / steps;
      for (var i = 0; i < steps; i++) [x, y].forEach(function (a) { a.v += (k * (a.target - a.p) - d * a.v) * h; a.p += a.v * h; });
      var tau = light.target > light.p ? 0.18 : slow ? 0.9 : 0.45;
      light.p += (light.target - light.p) * (1 - Math.exp(-dt / tau));
      write();
      var moving = Math.abs(x.target - x.p) > 5e-4 || Math.abs(y.target - y.p) > 5e-4 || Math.abs(x.v) > 5e-4 || Math.abs(y.v) > 5e-4 || Math.abs(light.target - light.p) > 2e-3;
      if (moving) raf = requestAnimationFrame(frame);
      else { x.p = x.target; y.p = y.target; light.p = light.target; write(); raf = 0; }
    }
    function wake() { if (raf) return; last = performance.now(); raf = requestAnimationFrame(frame); }
    function aim(nx, ny, on) { x.target = clamp(nx, -1, 1); y.target = clamp(ny, -1, 1); light.target = on === false ? 0 : 1; slowUntil = 0; wake(); }
    function aimAt(e) { var r = root.getBoundingClientRect(); if (!r.width || !r.height) return; aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1); }
    function release() { aim(0, 0, false); }
    root.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') aimAt(e); });
    root.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' || e.pointerId === touchId) aimAt(e); });
    root.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') release(); });
    root.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; touchId = e.pointerId; aimAt(e); });
    function up(e) { if (e.pointerId !== touchId) return; touchId = null; release(); }
    root.addEventListener('pointerup', up); root.addEventListener('pointercancel', up);
    new ResizeObserver(function () { size.width = root.offsetWidth; size.height = root.offsetHeight; write(); }).observe(root);
    function intro() { x.p = 0.62; y.p = -0.55; light.p = 1; slowUntil = performance.now() + 1400; write(); wake(); }
    if (o.intro && !reduced) {
      // dispara a introducao quando o cartao entra na tela, nao no carregamento
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); intro(); } }, { threshold: 0.4 });
      io.observe(root);
    } else write();
  }
  global.ProfileCard = { mount: mount };
})(window);
