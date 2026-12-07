(function () {
  var SITE_NAME = '대전 ○○공구';
  var state = { modules: 269, unitPrice: 1000000, loanRatio: 0.8, rate: 0.05, tab: 'quote', loaded: false, sent: false, opened: false, changed: false };
  var result = null;

  var FACTS = [
    { label: '건물 용도', value: '공장', src: '건축물대장' },
    { label: '건물 구조', value: '일반철골구조', src: '건축물대장' },
    { label: '지붕 면적', value: '1,120㎡', src: '건축물대장' },
    { label: '지목', value: '공장용지', src: '토지대장' },
    { label: '연평균 일사량', value: '3.92kWh/㎡/일', src: '일사량 자료' },
    { label: '전력 판매 단가', value: '176.9원/kWh', src: '전력거래소' }
  ];
  var CHECKS = [
    { key: 'owner', label: '소유자', how: '등기부등본으로 확인' },
    { key: 'illegal', label: '위반건축물 여부', how: '건축물대장 발급본으로 확인' },
    { key: 'line', label: '한전 선로 여유', how: '한전 조회로 확인' }
  ];
  var checked = {};

  function $(id) { return document.getElementById(id); }
  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function num(n) { return Math.round(n).toLocaleString('ko-KR'); }
  function won(n) { return num(n) + '원'; }
  function big(n) {
    var man = Math.round(n / 10000);
    var sign = man < 0 ? '-' : '';
    man = Math.abs(man);
    var eok = Math.floor(man / 10000);
    var rest = man % 10000;
    var out = '';
    if (eok) out += eok + '억';
    if (rest) out += (eok ? ' ' : '') + rest.toLocaleString('ko-KR') + '만';
    if (!eok && !rest) out = '0';
    return sign + out + ' 원';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function paybackText(r) { return r.payback ? r.payback + '년차' : '20년 안에 회수되지 않음'; }

  function bindAll() {
    var r = result;
    var map = {
      siteName: SITE_NAME,
      kw: r.kw.toFixed(2) + 'kW',
      modules: num(r.modules) + '매',
      roofArea: '약 ' + num(r.roofArea) + '㎡',
      supply: won(r.supply),
      vat: won(r.vat),
      total: won(r.total),
      gen1: num(r.gen1) + 'kWh',
      revenue1: '약 ' + big(r.revenue1),
      payback: paybackText(r),
      net20: '약 ' + big(r.net20),
      net20Big: '약 ' + big(r.net20),
      equity: big(r.equity),
      loan: r.loan ? big(r.loan) : '없음',
      price: r.price.toFixed(1) + '원/kWh',
      loanTerms: r.loan ? '공사금액의 ' + Math.round(state.loanRatio * 100) + '%, 연 ' + (state.rate * 100).toFixed(1) + '%' : '없음'
    };
    all('[data-bind]').forEach(function (el) {
      var k = el.getAttribute('data-bind');
      if (k in map) el.textContent = map[k];
    });
  }

  /* ---------- 그래프 ---------- */
  // 휴대폰에서는 그림 폭을 줄여 글자가 작아지지 않게 한다
  function isNarrow() { return window.innerWidth < 700; }
  function barChart(values, opts) {
    var W = isNarrow() ? 380 : 720, H = isNarrow() ? 230 : 260, padL = isNarrow() ? 14 : 6, padR = isNarrow() ? 14 : 6, padT = 26, padB = 30;
    var max = Math.max.apply(null, values.concat([1]));
    var min = Math.min.apply(null, values.concat([0]));
    var span = max - min || 1;
    var bw = (W - padL - padR) / values.length;
    var zeroY = padT + (H - padT - padB) * (max / span);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.label) + '">';
    s += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + zeroY + '" y2="' + zeroY + '" class="ch-axis"/>';
    values.forEach(function (v, i) {
      var h = Math.abs(v) / span * (H - padT - padB);
      var x = padL + i * bw + bw * 0.16;
      var y = v >= 0 ? zeroY - h : zeroY;
      var cls = 'ch-bar' + (opts.mark && opts.mark(i) ? ' is-mark' : '') + (v < 0 ? ' is-neg' : '');
      s += '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.68).toFixed(1) + '" height="' + Math.max(h, 1).toFixed(1) + '" rx="2"/>';
      if (!opts.every || i % opts.every === 0 || i === values.length - 1) {
        s += '<text class="ch-val" x="' + (x + bw * 0.34).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle">' + esc(opts.fmt(v)) + '</text>';
      }
      s += '<text class="ch-x" x="' + (x + bw * 0.34).toFixed(1) + '" y="' + (H - 9) + '" text-anchor="middle">' + esc(opts.x(i)) + '</text>';
    });
    return s + '</svg>';
  }
  function genChart() {
    return barChart(result.monthly, {
      label: '월별 예상 발전량',
      fmt: function (v) { return (v / 1000).toFixed(1); },
      x: function (i) { return (i + 1) + '월'; }
    }) + '<p class="ch-unit">단위: 천 kWh</p>';
  }
  function profitChart() {
    return barChart(result.rows.map(function (r) { return r.net; }), {
      label: '연도별 순수익',
      every: 5,
      mark: function (i) { return i < 5; },
      fmt: function (v) { return num(v / 10000); },
      x: function (i) { return (i + 1) % 5 === 0 || i === 0 ? (i + 1) + '년' : ''; }
    }) + '<p class="ch-unit">단위: 만 원 · 진한 막대는 이자만 내는 거치 기간(1~5년)</p>';
  }
  function layoutSvg() {
    var n = result.modules;
    var cols = Math.max(4, Math.round(Math.sqrt(n * 1.9)));
    var rows = Math.ceil(n / cols);
    var cw = 1185, chh = 2246, gap = 120, pad = 700;
    var W = cols * (cw + gap) + pad * 2, H = rows * (chh + gap) + pad * 2;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="모듈 ' + n + '매 배치 도식">';
    s += '<rect class="ly-roof" x="0" y="0" width="' + W + '" height="' + H + '"/>';
    for (var i = 0; i < n; i++) {
      var c = i % cols, r = Math.floor(i / cols);
      s += '<rect class="ly-mod" x="' + (pad + c * (cw + gap)) + '" y="' + (pad + r * (chh + gap)) + '" width="' + cw + '" height="' + chh + '"/>';
    }
    return s + '</svg>';
  }

  /* ---------- 장면 1 미리보기 ---------- */
  function quotePane() {
    var r = result;
    var rows = [
      ['태양광 장치', '태양광 모듈 520W', num(r.modules) + '매', '초경량 모듈'],
      ['', '인버터', '1식', '3상 4선식'],
      ['', '분전함', '1식', '한전 송전 접속 분전함'],
      ['구조물', '구조물 제작 · 설치', '없음', '지붕 부착형이라 구조물이 없습니다'],
      ['', '자재 운송 · 장비', '1식', '모듈 운송, 크레인, 안전 점검 장비'],
      ['전기공사', '모듈 조립 · 인버터 · 배선', r.kw.toFixed(2) + 'kW', '모듈 설치, 결선, 송전 선로 공사'],
      ['대관 업무', '허가 · 도면 · 구조 검토 · 한전 신청', '1식', '전기사업 허가, 설치 도면, 구조 검토, 개발행위, 접속 연계']
    ];
    var h = '<div class="sheet"><div class="sheet-head"><h3>견 적 서</h3><dl>' +
      '<div><dt>수신</dt><dd>' + esc(SITE_NAME) + '</dd></div>' +
      '<div><dt>설치 형태</dt><dd>공장 지붕면 부착</dd></div>' +
      '<div><dt>설치 용량</dt><dd>' + r.kw.toFixed(2) + 'kW</dd></div>' +
      '<div><dt>유효기간</dt><dd>견적일로부터 14일</dd></div></dl></div>';
    h += '<div class="crm-scroll"><table class="crm-table"><thead><tr><th>구분</th><th>항목</th><th>수량</th><th>비고</th></tr></thead><tbody>';
    rows.forEach(function (x) { h += '<tr><td>' + esc(x[0]) + '</td><td>' + esc(x[1]) + '</td><td>' + esc(x[2]) + '</td><td>' + esc(x[3]) + '</td></tr>'; });
    h += '</tbody></table></div>';
    h += '<dl class="sheet-total"><div><dt>kW당 단가</dt><dd>' + won(state.unitPrice) + '</dd></div><div><dt>공사금액</dt><dd>' + won(r.supply) + '</dd></div><div><dt>부가세</dt><dd>' + won(r.vat) + '</dd></div><div class="is-strong"><dt>합계</dt><dd>' + won(r.total) + '</dd></div></dl>';
    h += '<p class="crm-hint">별도: 한전 접속 공사비, 한전 인입 · 수배전반, 모니터링 유지비, 전기안전관리비</p></div>';
    return h;
  }
  function profitPane() {
    var h = '<div class="crm-scroll"><table class="crm-table crm-table--num"><thead><tr><th>연차</th><th>발전량 (kWh)</th><th>매출</th><th>대출 상환</th><th>운영비</th><th>순수익</th><th>누적 (자기자금 차감)</th></tr></thead><tbody>';
    result.rows.forEach(function (r) {
      h += '<tr' + (r.year === result.payback ? ' class="is-pay"' : '') + '><td>' + r.year + '</td><td>' + num(r.gen) + '</td><td>' + num(r.revenue) + '</td><td>' + num(r.pay) + '</td><td>' + num(r.opex) + '</td><td>' + num(r.net) + '</td><td>' + num(r.cum) + '</td></tr>';
    });
    h += '</tbody></table></div><p class="crm-hint">색이 들어간 줄이 자기자금을 회수하는 해입니다. 단위: 원</p>';
    return h;
  }
  function renderPane() {
    var html = '';
    if (state.tab === 'quote') html = quotePane();
    else if (state.tab === 'gen') html = '<div class="crm-chart">' + genChart() + '</div><p class="crm-hint">1년차 합계 ' + num(result.gen1) + 'kWh · kW당 연 ' + num(result.genPerKw) + 'kWh</p>';
    else if (state.tab === 'profit') html = profitPane();
    else html = '<div class="crm-layout">' + layoutSvg() + '</div><p class="crm-hint">시안용 도식입니다. 실제로는 올린 도면이 그대로 들어갑니다.</p>';
    $('pane').innerHTML = html;
    all('[data-tab]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-tab') === state.tab); });
  }

  function renderFacts(animate) {
    var box = $('facts');
    if (!state.loaded) { box.innerHTML = ''; return; }
    box.innerHTML = FACTS.map(function (f, i) {
      return '<div' + (animate ? ' class="is-in" style="animation-delay:' + (i * 140) + 'ms"' : '') + '><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '<span class="crm-src">' + esc(f.src) + '</span></dd></div>';
    }).join('');
    $('loadHint').textContent = '공공 자료 6칸을 채웠습니다. 용도 · 구조 · 지목은 시안용 예시 값입니다.';
    $('btnLoad').textContent = '다시 불러오기';
  }
  function renderChecks() {
    $('checks').innerHTML = CHECKS.map(function (c) {
      var on = !!checked[c.key];
      return '<li><div><b>' + esc(c.label) + '</b><span>' + esc(c.how) + '</span></div>' +
        '<span class="crm-chip ' + (on ? 'is-ok' : 'is-wait') + '">' + (on ? '확인 완료' : '확인 전') + '</span>' +
        '<button type="button" class="crm-btn crm-btn--text" data-check="' + c.key + '">' + (on ? '되돌리기' : '확인함') + '</button></li>';
    }).join('');
  }
  function renderLog() {
    var log = $('sendLog');
    if (!state.sent) { log.innerHTML = '<li class="is-empty">아직 보낸 기록이 없습니다.</li>'; $('afterSend').hidden = true; return; }
    var items = ['<li><b>메일 발송됨</b><span>방금</span></li>', '<li><b>카카오톡 발송됨</b><span>방금</span></li>'];
    items.push(state.opened
      ? '<li class="is-open"><b>고객이 제안서를 열었습니다</b><span>방금</span></li>'
      : '<li class="is-wait"><b>아직 열어 보지 않음</b><span>열면 여기에 표시됩니다</span></li>');
    log.innerHTML = items.join('');
    $('afterSend').hidden = false;
    $('btnSend').textContent = '다시 보내기';
  }

  function recalc() {
    result = DemoCalc.calcQuote(state);
    bindAll();
    renderPane();
    $('ppLayout').innerHTML = layoutSvg();
    $('ppGen').innerHTML = genChart();
    $('ppProfit').innerHTML = profitChart();
  }

  /* ---------- 번호 안내: 다음에 누를 곳을 한 번에 하나만 알려 준다 ---------- */
  function updateGuide() {
    var scene = document.body.getAttribute('data-scene');
    var no, text, target;
    if (scene === '1' && !state.loaded) { no = 1; text = '[주소로 불러오기]를 눌러 보세요. 현장 정보가 채워집니다.'; target = '#btnLoad'; }
    else if (scene === '1' && !state.changed) { no = 2; text = '[+]를 눌러 모듈 매수를 바꿔 보세요. 금액과 수익이 함께 바뀝니다.'; target = '#modPlus'; }
    else if (scene === '1') { no = 3; text = '[발송 화면으로]를 눌러 보세요.'; target = '#viewQuote [data-go="2"]'; }
    else if (scene === '2' && !state.sent) { no = 4; text = '[보내기]를 눌러 보세요.'; target = '#btnSend'; }
    else if (scene === '2') { no = 5; text = '메일 안의 [제안서 보기]를 눌러 보세요. 고객이 받는 화면이 열립니다.'; target = '.mail-cta'; }
    else { no = 6; text = '고객이 받는 화면입니다. 아래로 내려 보세요.'; target = null; }
    $('guideNo').textContent = no;
    $('guideText').textContent = text;
    all('.is-hint').forEach(function (el) { el.classList.remove('is-hint'); });
    var el = target && document.querySelector(target);
    if (el) el.classList.add('is-hint');
  }

  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2200);
  }

  function go(scene) {
    scene = String(scene);
    document.body.setAttribute('data-scene', scene);
    $('crm').hidden = scene === '3';
    $('pp').hidden = scene !== '3';
    $('viewQuote').hidden = scene !== '1';
    $('viewSend').hidden = scene !== '2';
    $('crmTitle').textContent = scene === '2' ? '견적 발송' : '견적 작성';
    all('#crmSteps li').forEach(function (li) {
      var step = li.getAttribute('data-step');
      li.classList.remove('is-now');
      if (step === 'quote') { li.classList.toggle('is-done', scene !== '1'); li.classList.toggle('is-now', scene === '1'); }
      if (step === 'send') { li.classList.toggle('is-done', state.sent); li.classList.toggle('is-now', scene === '2' && !state.sent); }
    });
    all('.dm-bar [data-go]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-go') === scene); });
    if (scene === '3' && state.sent) state.opened = true;
    renderLog();
    updateGuide();
    window.scrollTo(0, 0);
  }

  function setModules(v) {
    v = Math.round(Number(v));
    if (!isFinite(v)) v = 269;
    state.modules = Math.min(2000, Math.max(10, v));
    $('modules').value = state.modules;
    recalc();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button, a');
    if (!t) return;
    if (t.hasAttribute('data-go')) { go(t.getAttribute('data-go')); return; }
    if (t.hasAttribute('data-tab')) { state.tab = t.getAttribute('data-tab'); renderPane(); return; }
    if (t.hasAttribute('data-check')) { var k = t.getAttribute('data-check'); checked[k] = !checked[k]; renderChecks(); return; }
    if (t.hasAttribute('data-toast')) { toast(t.getAttribute('data-toast')); return; }
    if (t.id === 'btnLoad') { state.loaded = true; renderFacts(true); updateGuide(); return; }
    if (t.id === 'modMinus') { state.changed = true; setModules(state.modules - 10); updateGuide(); return; }
    if (t.id === 'modPlus') { state.changed = true; setModules(state.modules + 10); updateGuide(); return; }
    if (t.id === 'btnPdf') { toast('시안에서는 저장되지 않습니다'); return; }
    if (t.id === 'btnSend') { state.sent = true; state.opened = false; go('2'); toast('메일과 카카오톡으로 보냈습니다 (시안)'); return; }
  });
  $('modules').addEventListener('change', function () { state.changed = true; setModules(this.value); updateGuide(); });
  ['unitPrice', 'loanRatio', 'rate'].forEach(function (id) {
    $(id).addEventListener('change', function () { state[id] = Number(this.value); recalc(); });
  });

  var wasNarrow = isNarrow();
  window.addEventListener('resize', function () { if (isNarrow() !== wasNarrow) { wasNarrow = isNarrow(); recalc(); } });

  renderChecks();
  recalc();
  var m = /[?&]scene=([123])/.exec(location.search);
  if (/[?&]loaded=1/.test(location.search)) { state.loaded = true; renderFacts(false); }
  if (/[?&]sent=1/.test(location.search)) state.sent = true;
  // 제안 링크 안(/demo/)에서 열렸을 때만 돌아가기 버튼을 보인다
  if (/^https?:$/.test(location.protocol) && /\/demo\/(index\.html)?$/.test(location.pathname)) $('back').hidden = false;
  go(m ? m[1] : '1');

  // 첫 진입 안내: 샘플이라는 점을 먼저 알린다. 시험용 주소(?scene= 등)로 열면 건너뛴다
  (function () {
    var intro = document.getElementById('intro');
    if (!intro) return;
    function close() { intro.hidden = true; }
    if (location.search) { close(); return; }
    document.getElementById('introGo').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.getElementById('introGo').focus();
  })();
})();
