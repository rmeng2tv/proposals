(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.stage section'));
  var stage = document.querySelector('.stage');
  var prev = document.getElementById('prev'), next = document.getElementById('next'), count = document.getElementById('count');
  var now = 0;
  function fit() {
    var s = Math.min(stage.clientWidth / 1920, stage.clientHeight / 1080);
    var x = (stage.clientWidth - 1920 * s) / 2, y = (stage.clientHeight - 1080 * s) / 2;
    slides.forEach(function (el) { el.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; });
  }
  function show(i) {
    now = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach(function (el, k) { el.classList.toggle('on', k === now); });
    count.textContent = (now + 1) + ' / ' + slides.length;
    prev.disabled = now === 0;
    next.disabled = now === slides.length - 1;
    if (history.replaceState) history.replaceState(null, '', '#' + (now + 1));
  }
  prev.addEventListener('click', function () { show(now - 1); });
  next.addEventListener('click', function () { show(now + 1); });
  stage.addEventListener('click', function (e) { show(now + (e.clientX < stage.clientWidth / 3 ? -1 : 1)); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') show(now + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') show(now - 1);
  });
  var startX = null;
  stage.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) { e.preventDefault(); show(now + (dx < 0 ? 1 : -1)); }
  });
  window.addEventListener('resize', fit);
  fit();
  show((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
