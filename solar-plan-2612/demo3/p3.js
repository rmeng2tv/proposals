(function () {
  // 단계 이름은 재경에너지 블로그의 진행 순서를 따른다. 서류 이름은 실제 양식을 받기 전이라 단계 이름으로만 적는다.
  var STEPS = ['부지 · 선로 검토', '발전사업 허가', '개발행위 허가', '한전 계약', '공사계획 신고', '시공', '사용전 검사', '설비 확인 · 사업 개시'];
  var NEXT = ['선로 여유와 건물 서류 확인', '허가 신청 서류 제출', '개발행위 신고 서류 제출', '한전 계약 서류 제출', '공사계획 신고서 제출', '시공팀 일정 확정', '검사 일정 잡기', '사업 개시 신고'];

  function fresh() {
    return [
      { id: 'a', name: '대전 ○○공구', kind: '공장 지붕', kw: '139.88kW', step: 0, who: '담당 가', due: 3, doc: false },
      { id: 'b', name: '서천 ○○축사', kind: '축사 지붕', kw: '330kW', step: 3, who: '담당 나', due: 2, doc: false },
      { id: 'c', name: '부여 ○○창고', kind: '창고 지붕', kw: '200kW', step: 5, who: '담당 가', due: 9, doc: true },
      { id: 'd', name: '청양 ○○축사', kind: '축사 지붕', kw: '99kW', step: 6, who: '담당 나', due: 5, doc: true },
      { id: 'e', name: '서천 ○○버섯창고', kind: '창고 지붕', kw: '80kW', step: 1, who: '담당 가', due: 12, doc: false }
    ];
  }
  var sites = fresh();
  var picked = null;
  var did = { pick: false, doc: false, next: false };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function site(id) { return sites.filter(function (s) { return s.id === id; })[0]; }
  function isDone(s) { return s.step >= STEPS.length; }

  function renderSum() {
    var open = sites.filter(function (s) { return !isDone(s); });
    var soon = open.filter(function (s) { return s.due <= 3; }).length;
    var docs = open.filter(function (s) { return !s.doc; }).length;
    $('sum').innerHTML =
      '<div><p>진행 중인 현장</p><strong>' + open.length + '곳</strong></div>' +
      '<div class="' + (soon ? 'is-warn' : '') + '"><p>기한 3일 이내</p><strong>' + soon + '건</strong></div>' +
      '<div><p>작성할 서류</p><strong>' + docs + '건</strong></div>' +
      '<div><p>이번 달 준공</p><strong>' + sites.filter(isDone).length + '곳</strong></div>';
  }
  function renderSites() {
    $('sites').innerHTML = sites.map(function (s) {
      var chip = isDone(s) ? '<span class="crm-chip is-done">준공</span>'
        : '<span class="crm-chip ' + (s.due <= 3 ? 'is-wait' : 'is-go') + '">' + esc(STEPS[s.step]) + '</span>';
      return '<li><button type="button" data-site="' + s.id + '"' + (picked === s.id ? ' class="is-on"' : '') + '><b>' + esc(s.name) + '</b>' +
        '<small>' + esc(s.kind) + ' · ' + esc(s.kw) + '</small>' + chip + '</button></li>';
    }).join('');
  }
  function renderTodo() {
    var open = sites.filter(function (s) { return !isDone(s); }).sort(function (a, b) { return a.due - b.due; });
    $('todo').innerHTML = open.map(function (s) {
      return '<li><b>' + esc(s.who) + '</b><span>' + esc(s.name) + ' · ' + esc(NEXT[s.step]) + '</span><em>' + s.due + '일 남음</em></li>';
    }).join('') || '<li><span>남은 할 일이 없습니다.</span></li>';
  }
  function renderDetail() {
    var s = picked && site(picked);
    if (!s) { $('detail').innerHTML = '<p class="p3-empty">왼쪽에서 현장을 눌러 보세요.</p>'; return; }
    var h = '<div class="p3-title"><div><h2>' + esc(s.name) + '</h2><p>' + esc(s.kind) + ' · ' + esc(s.kw) + ' · 견적에서 넘어온 현장</p></div></div>';
    h += '<ol class="p3-steps">' + STEPS.map(function (n, i) {
      return '<li class="' + (i < s.step ? 'is-done' : i === s.step ? 'is-now' : '') + '">' + esc(n) + '</li>';
    }).join('') + '</ol>';
    if (isDone(s)) {
      h += '<p class="p3-done">모든 단계를 마쳤습니다. 서류는 현장 파일함에 보관됩니다.</p>';
    } else {
      h += '<dl class="p3-next"><div><dt>지금 단계</dt><dd>' + esc(STEPS[s.step]) + '</dd></div><div><dt>다음 할 일</dt><dd>' + esc(NEXT[s.step]) + '</dd></div><div><dt>담당 · 기한</dt><dd>' + esc(s.who) + ' · ' + s.due + '일 남음</dd></div></dl>';
      h += '<h3 class="crm-h3">이 단계의 서류</h3><p class="crm-hint">쓰시는 양식을 등록해 두면 주소, 용량, 사업주 같은 현장 정보가 자동으로 들어갑니다.</p>';
      h += '<ul class="p3-docs"><li><div><b>' + esc(STEPS[s.step]) + ' 서류</b><small>등록한 양식 기준</small></div>' +
        '<span class="crm-chip ' + (s.doc ? 'is-ok' : 'is-wait') + '">' + (s.doc ? '작성됨' : '작성 전') + '</span>' +
        '<button type="button" class="crm-btn crm-btn--line" id="btnDoc"' + (s.doc ? ' disabled' : '') + '>자동 작성</button></li></ul>';
      h += '<div class="crm-actions"><button type="button" class="crm-btn crm-btn--primary" id="btnNext">이 단계 마치고 다음으로</button></div>';
    }
    $('detail').innerHTML = h;
  }

  function updateGuide() {
    var no, text, target;
    if (!did.pick) { no = 1; text = '왼쪽 목록에서 현장 하나를 눌러 보세요.'; target = '#sites button'; }
    else if (!did.doc) { no = 2; text = '[자동 작성]을 눌러 보세요. 서류에 현장 정보가 채워집니다.'; target = '#btnDoc:not([disabled])'; }
    else if (!did.next) { no = 3; text = '[이 단계 마치고 다음으로]를 눌러 보세요. 할 일 목록이 함께 바뀝니다.'; target = '#btnNext'; }
    else { no = 4; text = '현장마다 지금 단계와 다음 할 일이 이렇게 보입니다. 다른 현장도 눌러 보세요.'; target = null; }
    $('guideNo').textContent = no;
    $('guideText').textContent = text;
    Array.prototype.forEach.call(document.querySelectorAll('.is-hint'), function (el) { el.classList.remove('is-hint'); });
    var el = target && document.querySelector(target);
    if (el) el.classList.add('is-hint');
    else if (no === 2 && !document.querySelector('#btnDoc')) { $('guideText').textContent = '서류가 아직 없는 현장(대전 ○○공구)을 눌러 [자동 작성]을 해 보세요.'; }
  }
  function render() { renderSum(); renderSites(); renderTodo(); renderDetail(); updateGuide(); }

  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2400);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-site')) {
      picked = t.getAttribute('data-site'); did.pick = true; render();
      // 휴대폰에서는 상세가 목록 아래에 있어 눌러도 안 보인다. 그쪽으로 내려 준다
      if (window.innerWidth < 980) $('detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var s = picked && site(picked);
    if (t.id === 'btnDoc' && s) { s.doc = true; did.doc = true; render(); toast('현장 정보로 서류를 채웠습니다 (시안)'); return; }
    if (t.id === 'btnNext' && s) {
      s.step += 1; s.doc = false; s.due = 14; did.next = true; render();
      toast(isDone(s) ? '준공 처리했습니다 (시안)' : '다음 단계로 넘겼습니다. 담당자에게 할 일이 전달됩니다 (시안)');
      return;
    }
    if (t.id === 'reset') { sites = fresh(); picked = null; did = { pick: false, doc: false, next: false }; render(); window.scrollTo(0, 0); }
  });

  if (/^https?:$/.test(location.protocol) && /\/demo3\/(index\.html)?$/.test(location.pathname)) $('back').hidden = false;
  var m = /[?&]site=([a-e])/.exec(location.search);
  if (m) { picked = m[1]; did.pick = true; }
  render();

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
