// Picks a place: the whole screen becomes it, and Play opens the game there. The game keeps the player's place under the same key (its Maps screen writes it too), so the page opens where they were.
(function () {
  var scenes = JSON.parse(document.getElementById('scenes').textContent), buttons = [].slice.call(document.querySelectorAll('.places button')), world = document.querySelector('.world');
  var title = document.getElementById('title'), line = document.getElementById('line'), play = document.querySelector('.play'), now = 0, picked = false, turn = 0;
  var tall = matchMedia('(max-aspect-ratio: 4/5)');
  function read(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function same(a, b) { return !!a && !!b && a.map === b.map && (a.bus || '') === (b.bus || ''); }
  function src(s) { return tall.matches ? s.tall : innerWidth * devicePixelRatio > 1700 ? s.wide : s.mid; }
  function show(i, quiet) {
    now = i; var s = scenes[i], my = ++turn, im = new Image(); im.alt = ''; im.style.setProperty('--focus', s.focus); im.src = src(s);
    buttons.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
    title.textContent = s.title; line.textContent = s.line; play.href = s.href;
    if (!quiet) { var li = buttons[i].parentNode, strip = li.parentNode; strip.scrollTo({ left: li.offsetLeft - (strip.clientWidth - li.offsetWidth) / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    function put() { if (my !== turn) return; world.appendChild(im); im.offsetWidth; im.className = 'on'; var old = [].filter.call(world.children, function (o) { return o !== im; }); setTimeout(function () { old.forEach(function (o) { o.remove(); }); }, 700); }
    im.decode ? im.decode().then(put, put) : (im.onload = put);
  }
  buttons.forEach(function (b, i) { b.addEventListener('click', function () { picked = true; if (i !== now) show(i); }); });
  addEventListener('keydown', function (e) {
    var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); picked = true; var n = (now + d + scenes.length) % scenes.length; show(n); if (buttons.indexOf(document.activeElement) >= 0) buttons[n].focus({ preventScroll: true });
  });
  play.addEventListener('click', function () {
    var s = scenes[now]; if (!picked || !s.save || same(read(s.save.map), s.start)) return; // nothing was picked, or they are there already: the game opens as they left it
    try { localStorage.setItem(s.save.map, JSON.stringify(s.start)); if (s.road) localStorage.setItem(s.save.road, JSON.stringify({ map: s.start.map })); } catch (e) { /* storage is off: the game opens on its first road */ }
  });
  for (var i = 0; i < scenes.length; i++) if (scenes[i].save && same(read(scenes[i].save.map), scenes[i].start)) { if (i) show(i); break; }
  tall.addEventListener && tall.addEventListener('change', function () { show(now, true); });
})();
