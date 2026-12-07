(function () {
  // 2단계(업무 시스템 기본) 체험: 문의를 나눠 맡고, 기록을 남기고, 견적서를 화면에서 만들어 보낸다.
  // 발전량·수익표 자동 계산과 고객용 제안서 화면은 3단계(../demo/)에 있다.
  var STEPS = ['문의 접수', '상담', '견적 보냄', '계약'];
  var WHO = ['담당 가', '담당 나'];

  function fresh() {
    return [
      { id: 'a', name: '대전 ○○공구', from: '홈페이지 문의', kind: '공장 지붕', addr: '대전 대덕구', step: 0, who: '', memos: [], quoted: false },
      { id: 'b', name: '서천 ○○축사', from: '전화', kind: '축사 지붕', addr: '충남 서천군', step: 0, who: '', memos: [], quoted: false },
      { id: 'c', name: '부여 ○○창고', from: '소개', kind: '창고 지붕', addr: '충남 부여군', step: 1, who: '담당 가', memos: [{ who: '담당 가', text: '지붕 면적 약 600㎡, 대출 상담 원함.' }], quoted: false },
      { id: 'd', name: '청양 ○○축사', from: '홈페이지 문의', kind: '축사 지붕', addr: '충남 청양군', step: 2, who: '담당 나', memos: [{ who: '담당 나', text: '견적서 보냄. 다음 주 화요일에 다시 통화하기로 함.' }], quoted: true }
    ];
  }
  var items = fresh();
  var picked = null;
  var did = { pick: false, who: false, memo: false, quote: false };
  var form = { kw: 100, price: 1000000 };

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function one(id) { return items.filter(function (x) { return x.id === id; })[0]; }
  function won(n) { return Math.round(n).toLocaleString('ko-KR') + '원'; }

  function renderSum() {
    function count(f) { return items.filter(f).length; }
    $('sum').innerHTML =
      '<div class="' + (count(function (x) { return !x.who; }) ? 'is-warn' : '') + '"><p>담당 없는 문의</p><strong>' + count(function (x) { return !x.who; }) + '건</strong></div>' +
      '<div><p>상담 중</p><strong>' + count(function (x) { return x.step === 1; }) + '건</strong></div>' +
      '<div><p>견적 보냄</p><strong>' + count(function (x) { return x.step === 2; }) + '건</strong></div>' +
      '<div><p>계약</p><strong>' + count(function (x) { return x.step === 3; }) + '건</strong></div>';
  }
  function renderList() {
    $('list').innerHTML = items.map(function (x) {
      var chip = !x.who ? '<span class="crm-chip is-new">담당 없음</span>' : '<span class="crm-chip is-go">' + esc(STEPS[x.step]) + '</span>';
      return '<li><button type="button" data-id="' + x.id + '"' + (picked === x.id ? ' class="is-on"' : '') + '><b>' + esc(x.name) + '</b>' +
        '<small>' + esc(x.from) + ' · ' + esc(x.kind) + (x.who ? ' · ' + esc(x.who) : '') + '</small>' + chip + '</button></li>';
    }).join('');
  }
  function renderTodo() {
    var rows = items.filter(function (x) { return x.who && x.step < 3; }).map(function (x) {
      var what = x.step === 0 ? '첫 통화하기' : x.step === 1 ? '견적서 보내기' : '견적 보낸 뒤 다시 연락하기';
      return '<li><b>' + esc(x.who) + '</b><span>' + esc(x.name) + ' · ' + what + '</span><em></em></li>';
    });
    $('todo').innerHTML = rows.join('') || '<li><span>담당자를 정하면 여기에 할 일이 생깁니다.</span></li>';
  }
  function renderDetail() {
    var x = picked && one(picked);
    if (!x) { $('detail').innerHTML = '<p class="p3-empty">왼쪽에서 문의를 눌러 보세요.</p>'; return; }
    var total = form.kw * form.price;
    var h = '<div class="p3-title"><div><h2>' + esc(x.name) + '</h2><p>' + esc(x.from) + ' · ' + esc(x.kind) + ' · ' + esc(x.addr) + '</p></div></div>';
    h += '<ol class="p2-steps">' + STEPS.map(function (n, i) { return '<li class="' + (i < x.step ? 'is-done' : i === x.step ? 'is-now' : '') + '">' + esc(n) + '</li>'; }).join('') + '</ol>';

    h += '<h3 class="crm-h3">담당자</h3><div class="p2-row"><select class="crm-input" id="who"><option value="">정해지지 않음</option>' +
      WHO.map(function (w) { return '<option' + (x.who === w ? ' selected' : '') + '>' + w + '</option>'; }).join('') +
      '</select><button type="button" class="crm-btn crm-btn--line" id="btnWho">담당 정하기</button></div>';

    h += '<h3 class="crm-h3">통화 메모</h3><ul class="p2-memo">' + (x.memos.map(function (m) { return '<li><b>' + esc(m.text) + '</b><span>' + esc(m.who) + '</span></li>'; }).join('') || '<li><span>남긴 메모가 없습니다.</span></li>') + '</ul>' +
      '<div class="p2-row"><input class="crm-input" id="memo" value="지붕 면적과 한전 계약 명의를 확인하기로 함." aria-label="통화 메모"><button type="button" class="crm-btn crm-btn--line" id="btnMemo">메모 남기기</button></div>';

    h += '<h3 class="crm-h3">견적서 작성</h3><div class="p2-quote">' +
      '<div><label class="crm-label" for="kw">설비 용량 (kW)</label><input class="crm-input" id="kw" type="number" min="1" max="3000" value="' + form.kw + '" inputmode="numeric"></div>' +
      '<div><label class="crm-label" for="price">kW당 단가</label><select class="crm-input" id="price">' +
      [950000, 1000000, 1100000, 1200000].map(function (p) { return '<option value="' + p + '"' + (p === form.price ? ' selected' : '') + '>' + p.toLocaleString('ko-KR') + '원</option>'; }).join('') + '</select></div></div>' +
      '<p class="p2-total"><span>공사금액 ' + won(total) + ' + 부가세 ' + won(total * 0.1) + '</span><strong>' + won(total * 1.1) + '</strong></p>' +
      '<div class="crm-actions"><button type="button" class="crm-btn crm-btn--primary" id="btnQuote">' + (x.quoted ? '견적서 다시 보내기' : '견적서 보내기') + '</button></div>' +
      '<p class="p2-auto"><b>3단계에서는</b> 주소만 넣으면 건물 정보가 채워지고, 발전량과 20년 수익표, 고객용 제안서 화면까지 함께 만들어집니다.</p>';
    $('detail').innerHTML = h;
  }

  function updateGuide() {
    var no, text, target;
    if (!did.pick) { no = 1; text = '담당 없는 문의를 눌러 보세요.'; target = '#list button'; }
    else if (!did.who) { no = 2; text = '담당자를 고르고 [담당 정하기]를 눌러 보세요. 그 사람의 할 일로 넘어갑니다.'; target = '#btnWho'; }
    else if (!did.memo) { no = 3; text = '[메모 남기기]를 눌러 보세요. 통화 내용이 기록으로 남습니다.'; target = '#btnMemo'; }
    else if (!did.quote) { no = 4; text = '[견적서 보내기]를 눌러 보세요.'; target = '#btnQuote'; }
    else { no = 5; text = '누가 맡았고 어디까지 갔는지가 이렇게 남습니다. 다른 문의도 눌러 보세요.'; target = null; }
    $('guideNo').textContent = no;
    $('guideText').textContent = text;
    Array.prototype.forEach.call(document.querySelectorAll('.is-hint'), function (el) { el.classList.remove('is-hint'); });
    var el = target && document.querySelector(target);
    if (el) el.classList.add('is-hint');
    else if (did.pick && no < 5) $('guideText').textContent = '왼쪽에서 문의를 하나 눌러 주세요.';
  }
  function render() { renderSum(); renderList(); renderTodo(); renderDetail(); updateGuide(); }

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
    if (t.hasAttribute('data-id')) {
      picked = t.getAttribute('data-id'); did.pick = true; render();
      // 휴대폰에서는 상세가 목록 아래에 있어 그쪽으로 내려 준다
      if (window.innerWidth < 980) $('detail').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var x = picked && one(picked);
    if (t.id === 'reset') { items = fresh(); picked = null; did = { pick: false, who: false, memo: false, quote: false }; form = { kw: 100, price: 1000000 }; render(); window.scrollTo(0, 0); return; }
    if (!x) return;
    if (t.id === 'btnWho') {
      var w = $('who').value || WHO[0];
      x.who = w; did.who = true; render(); toast(w + '의 할 일로 넘겼습니다 (시안)'); return;
    }
    if (t.id === 'btnMemo') {
      var text = $('memo').value.trim();
      if (!text) { toast('메모 내용을 적어 주세요'); return; }
      x.memos.push({ who: x.who || '담당 미정', text: text });
      if (x.step === 0) x.step = 1;
      did.memo = true; render(); toast('메모를 남겼습니다 (시안)'); return;
    }
    if (t.id === 'btnQuote') {
      x.quoted = true; if (x.step < 2) x.step = 2;
      if (!x.who) x.who = WHO[0];
      did.quote = true; render(); toast('견적서를 보냈습니다 (시안)'); return;
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'kw') { form.kw = Math.min(3000, Math.max(1, Math.round(Number(e.target.value) || 100))); renderDetail(); updateGuide(); }
    if (e.target.id === 'price') { form.price = Number(e.target.value); renderDetail(); updateGuide(); }
  });

  if (/^https?:$/.test(location.protocol) && /\/demo2\/(index\.html)?$/.test(location.pathname)) $('back').hidden = false;
  var m = /[?&]id=([a-d])/.exec(location.search);
  if (m) { picked = m[1]; did.pick = true; }
  render();
})();
