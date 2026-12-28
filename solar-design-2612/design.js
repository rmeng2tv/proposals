// 시안 전환(1·2·3)과 화면 전환(첫 화면·하위 화면·사례 상세). 주소에 쿼리를 붙이지 않는다 (카카오톡 인앱 브라우저).
(function () {
  var state = { v: '1', s: 'home' };
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 }) : null;

  function show() {
    document.querySelectorAll('.mk-v').forEach(function (el) { el.classList.toggle('is-on', el.dataset.v === state.v); });
    document.querySelectorAll('.mk-s').forEach(function (el) { el.classList.toggle('is-on', el.dataset.s === state.s); });
    document.querySelectorAll('[data-pick-v]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.pickV === state.v); });
    document.querySelectorAll('[data-pick-s]').forEach(function (b) { b.classList.toggle('is-on', b.dataset.pickS === state.s); });
    window.scrollTo(0, 0);
    document.querySelectorAll('.mk-v.is-on .mk-s.is-on .rv').forEach(function (el) {
      el.classList.remove('in');
      if (io) io.observe(el); else el.classList.add('in');
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-pick-v], [data-pick-s], [data-go]');
    if (!t) return;
    e.preventDefault();
    if (t.dataset.pickV) state.v = t.dataset.pickV;
    if (t.dataset.pickS) state.s = t.dataset.pickS;
    if (t.dataset.go) state.s = t.dataset.go;
    show();
  });

  show();
})();
