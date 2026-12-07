(function () {
  // 2단계(업무 시스템 기본) 체험. 문의를 나눠 맡고, 기록을 남기고, 견적서를 화면에서 만들어 보낸다.
  // 발전량·수익표 자동 계산과 고객용 제안서 화면은 3단계(../demo/)에 있다.
  var STEPS = ['문의 접수', '상담', '견적 보냄', '계약'];
  var WHO = ['담당 가', '담당 나', '담당 다'];
  var VIEWS = { dash: ['한눈에', '대시보드'], leads: ['영업', '문의 · 고객'], quotes: ['영업', '견적'], cal: ['영업', '일정'], staff: ['관리', '직원 · 권한'] };

  function fresh() {
    return [
      { id: 'a', name: '대전 ○○공구', from: '홈페이지', kind: '공장 지붕', region: '대전 대덕구', kw: 140, step: 0, who: '', day: '오늘', memos: [], quoted: 0 },
      { id: 'b', name: '서천 ○○축사', from: '전화', kind: '축사 지붕', region: '충남 서천군', kw: 330, step: 0, who: '', day: '오늘', memos: [], quoted: 0 },
      { id: 'c', name: '부여 ○○창고', from: '소개', kind: '창고 지붕', region: '충남 부여군', kw: 200, step: 1, who: '담당 가', day: '어제', memos: [{ who: '담당 가', text: '지붕 면적 약 600㎡, 대출 상담 원함.' }], quoted: 0 },
      { id: 'd', name: '청양 ○○축사', from: '홈페이지', kind: '축사 지붕', region: '충남 청양군', kw: 99, step: 2, who: '담당 나', day: '3일 전', memos: [{ who: '담당 나', text: '견적서 보냄. 다음 주 화요일에 다시 통화하기로 함.' }], quoted: 108900000 },
      { id: 'e', name: '논산 ○○물류', from: '소개', kind: '창고 지붕', region: '충남 논산시', kw: 480, step: 2, who: '담당 가', day: '4일 전', memos: [{ who: '담당 가', text: '구조 검토 결과 전달. 내부 결재 중.' }], quoted: 528000000 },
      { id: 'f', name: '세종 ○○식품', from: '블로그', kind: '공장 지붕', region: '세종시', kw: 260, step: 1, who: '담당 나', day: '5일 전', memos: [{ who: '담당 나', text: '타공 없는 시공에 관심. 현장 실사 일정 잡는 중.' }], quoted: 0 },
      { id: 'g', name: '서천 ○○농장', from: '소개', kind: '축사 지붕', region: '충남 서천군', kw: 150, step: 3, who: '담당 가', day: '8일 전', memos: [{ who: '담당 가', text: '계약 완료. 인허가 준비 시작.' }], quoted: 165000000 },
      { id: 'h', name: '공주 ○○카센터', from: '홈페이지', kind: '매장 지붕', region: '충남 공주시', kw: 45, step: 3, who: '담당 나', day: '11일 전', memos: [{ who: '담당 나', text: '계약 완료.' }], quoted: 49500000 }
    ];
  }
  var items, view, tab, picked, did, form, feed;
  function init() {
    items = fresh(); view = 'dash'; tab = 'all'; picked = null;
    did = { menu: false, pick: false, who: false, memo: false, quote: false, back: false };
    form = { kw: 140, price: 1000000 };
    feed = [['담당 나', '세종 ○○식품 현장 실사 일정을 잡았습니다', '2시간 전'], ['담당 가', '논산 ○○물류에 견적서를 보냈습니다', '어제'], ['담당 가', '서천 ○○농장 계약을 등록했습니다', '8일 전']];
  }

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function one(id) { return items.filter(function (x) { return x.id === id; })[0]; }
  function won(n) { return Math.round(n).toLocaleString('ko-KR') + '원'; }
  function big(n) {
    var man = Math.round(n / 10000), eok = Math.floor(man / 10000), rest = man % 10000;
    return (eok ? eok + '억 ' : '') + (rest ? rest.toLocaleString('ko-KR') + '만 ' : '') + '원';
  }
  function count(f) { return items.filter(f).length; }
  function sum(f) { return items.filter(f).reduce(function (a, x) { return a + x.quoted; }, 0); }
  function chip(x) {
    if (!x.who) return '<span class="crm-chip is-new">담당 없음</span>';
    var cls = ['is-wait', 'is-go', 'is-q', 'is-ok'][x.step];
    return '<span class="crm-chip ' + cls + '">' + esc(STEPS[x.step]) + '</span>';
  }
  function whoTag(x) { return x.who ? '<span class="p2-who"><i>' + esc(x.who.slice(-1)) + '</i>' + esc(x.who) + '</span>' : '<span class="p2-none">정해지지 않음</span>'; }
  function todoRows() {
    return items.filter(function (x) { return x.who && x.step < 3; }).map(function (x) {
      var what = x.step === 0 ? '첫 통화하기' : x.step === 1 ? '견적서 보내기' : '견적 보낸 뒤 다시 연락하기';
      return '<li><b>' + esc(x.who) + '</b><div>' + esc(x.name) + ' · ' + what + '</div></li>';
    }).join('') || '<li><b></b><div>담당자를 정하면 여기에 할 일이 생깁니다.</div></li>';
  }

  /* ---------- 화면 ---------- */
  function dash() {
    var months = ['7월', '8월', '9월', '10월', '11월', '12월'], q = [5, 7, 6, 9, 11, 12], c = [1, 2, 1, 2, 3, 3];
    c[5] = 1 + count(function (x) { return x.step === 3; });
    var W = 560, H = 190, bw = W / 6, max = 13, s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="월별 문의와 계약 건수">';
    s += '<line x1="0" x2="' + W + '" y1="160" y2="160"/>';
    months.forEach(function (m, i) {
      var x = i * bw + bw * 0.2, h1 = q[i] / max * 130, h2 = c[i] / max * 130;
      s += '<rect class="b1" x="' + x + '" y="' + (160 - h1) + '" width="' + bw * 0.26 + '" height="' + h1 + '" rx="2"/>' +
        '<rect class="b2" x="' + (x + bw * 0.3) + '" y="' + (160 - h2) + '" width="' + bw * 0.26 + '" height="' + h2 + '" rx="2"/>' +
        '<text class="v" x="' + (x + bw * 0.13) + '" y="' + (154 - h1) + '" text-anchor="middle">' + q[i] + '</text>' +
        '<text class="v" x="' + (x + bw * 0.43) + '" y="' + (154 - h2) + '" text-anchor="middle">' + c[i] + '</text>' +
        '<text x="' + (x + bw * 0.28) + '" y="180" text-anchor="middle">' + m + '</text>';
    });
    s += '</svg>';
    var src = [['소개', 6], ['홈페이지', 4], ['전화', 1], ['블로그', 1]];
    var none = count(function (x) { return !x.who; });
    var h = '<div class="p2-kpi">' +
      '<div><p>이번 달 문의</p><strong>12건</strong><small>지난달보다 1건 많음</small></div>' +
      '<div class="' + (none ? 'is-warn' : '') + '"><p>담당 없는 문의</p><strong>' + none + '건</strong><small>' + (none ? '맡을 사람을 정해 주세요' : '모두 담당이 정해졌습니다') + '</small></div>' +
      '<div><p>견적 보냄</p><strong>' + count(function (x) { return x.step === 2; }) + '건</strong><small>' + big(sum(function (x) { return x.step === 2; })) + '</small></div>' +
      '<div><p>이번 달 계약</p><strong>' + count(function (x) { return x.step === 3; }) + '건</strong><small>' + big(sum(function (x) { return x.step === 3; })) + '</small></div></div>';
    h += '<div class="p2-row2"><div class="crm-card"><div class="p2-card-h"><h2>월별 문의와 계약</h2><span>최근 6개월</span></div><div class="p2-chart">' + s + '</div>' +
      '<p class="p2-legend"><span><i class="sw1"></i>문의</span><span><i class="sw2"></i>계약</span></p></div>' +
      '<div class="crm-card"><div class="p2-card-h"><h2>문의가 들어온 길</h2><span>이번 달</span></div><ul class="p2-bars">' +
      src.map(function (r) { return '<li>' + r[0] + '<span><b data-w="' + (r[1] / 6 * 100) + '"></b></span><em>' + r[1] + '건</em></li>'; }).join('') + '</ul></div></div>';
    h += '<div class="p2-row2"><div class="crm-card"><div class="p2-card-h"><h2>진행 단계</h2><span>지금 열려 있는 건</span></div><div class="p2-pipe">' +
      STEPS.map(function (n, i) { return '<div><p>' + n + '</p><strong>' + count(function (x) { return x.step === i; }) + '건</strong><small>' + (i >= 2 ? big(sum(function (x) { return x.step === i; })) : '&nbsp;') + '</small></div>'; }).join('') + '</div>' +
      '<div class="p2-card-h p2-mt"><h2>담당자별 할 일</h2><span>맡은 사람 화면에 뜹니다</span></div><ul class="p2-feed">' + todoRows() + '</ul></div>' +
      '<div class="crm-card"><div class="p2-card-h"><h2>최근 기록</h2><span>누가 무엇을 했는지</span></div><ul class="p2-feed">' +
      feed.map(function (f) { return '<li><b>' + esc(f[0]) + '</b><div>' + esc(f[1]) + '<em>' + esc(f[2]) + '</em></div></li>'; }).join('') + '</ul></div></div>';
    return h;
  }
  function leads() {
    var tabs = [['all', '전체', function () { return true; }], ['none', '담당 없음', function (x) { return !x.who; }], ['s1', '상담', function (x) { return x.who && x.step === 1; }], ['s2', '견적 보냄', function (x) { return x.step === 2; }], ['s3', '계약', function (x) { return x.step === 3; }]];
    var f = tabs.filter(function (t) { return t[0] === tab; })[0][2];
    var kw = ($('search').value || '').trim();
    var rows = items.filter(f).filter(function (x) { return !kw || (x.name + x.region + x.who + x.kind).indexOf(kw) >= 0; });
    var h = '<div class="p2-tabs">' + tabs.map(function (t) { return '<button type="button" data-tab="' + t[0] + '"' + (t[0] === tab ? ' class="is-on"' : '') + '>' + t[1] + '<b>' + count(t[2]) + '</b></button>'; }).join('') + '</div>';
    h += '<div class="crm-card p2-table"><div class="crm-scroll"><table class="crm-table"><thead><tr><th>고객</th><th class="hide-m">들어온 길</th><th class="hide-m">지역</th><th class="hide-m">희망 용량</th><th>담당</th><th>단계</th><th></th></tr></thead><tbody>';
    h += rows.map(function (x) {
      return '<tr><td>' + esc(x.name) + '<small>' + esc(x.kind) + ' · ' + esc(x.day) + '</small></td><td class="hide-m">' + esc(x.from) + '</td><td class="hide-m">' + esc(x.region) + '</td><td class="hide-m">' + x.kw + 'kW</td><td>' + whoTag(x) + '</td><td>' + chip(x) + '</td>' +
        '<td><button type="button" class="p2-open" data-id="' + x.id + '">열기</button></td></tr>';
    }).join('') || '<tr><td colspan="7">해당하는 문의가 없습니다.</td></tr>';
    return h + '</tbody></table></div></div>';
  }
  function quotes() {
    var rows = items.filter(function (x) { return x.quoted; });
    var h = '<div class="crm-card p2-table"><div class="crm-scroll"><table class="crm-table"><thead><tr><th>견적 번호</th><th>고객</th><th class="hide-m">용량</th><th>합계 (부가세 포함)</th><th class="hide-m">작성</th><th>상태</th></tr></thead><tbody>' +
      rows.map(function (x, i) { return '<tr><td>Q-2612-' + ('0' + (rows.length - i)).slice(-2) + '</td><td>' + esc(x.name) + '</td><td class="hide-m">' + x.kw + 'kW</td><td>' + won(x.quoted) + '</td><td class="hide-m">' + esc(x.who) + '</td><td>' + chip(x) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    return h + '<p class="p2-note"><b>2단계에서는</b> 단가표로 견적서를 만들어 보내고, 보낸 견적이 여기에 쌓입니다. <b>3단계에서는</b> 주소만 넣으면 건물 정보가 채워지고, 발전량과 20년 수익표, 고객용 제안서 화면까지 함께 만들어집니다.</p>';
  }
  function cal() {
    var days = [['월', '7일', [['10:00 통화', '부여 ○○창고 · 담당 가', '']]], ['화', '8일', [['14:00 현장 실사', '세종 ○○식품 · 담당 나', 'is-site'], ['16:30 통화', '청양 ○○축사 · 담당 나', '']]], ['수', '9일', [['11:00 견적 설명', '논산 ○○물류 · 담당 가', '']]], ['목', '10일', [['09:30 현장 실사', '대전 ○○공구 · 담당 미정', 'is-site']]], ['금', '11일', [['15:00 계약 서류', '서천 ○○농장 · 담당 가', '']]]];
    return '<div class="p2-cal">' + days.map(function (d, i) {
      return '<div' + (i === 0 ? ' class="is-today"' : '') + '><h3>' + d[0] + '<span>' + d[1] + (i === 0 ? ' · 오늘' : '') + '</span></h3>' +
        d[2].map(function (ev) { return '<p class="p2-ev ' + ev[2] + '"><b>' + ev[0] + '</b>' + ev[1] + '</p>'; }).join('') + '</div>';
    }).join('') + '</div><p class="p2-note">통화 약속과 현장 실사가 담당자와 함께 보입니다. 한 분의 달력에만 있던 일정이 모두의 화면에 뜹니다.</p>';
  }
  function staff() {
    var rows = [['담당 가', '관리자', 1, 1, 1, 1], ['담당 나', '영업', 1, 1, 1, 0], ['담당 다', '현장', 1, 0, 0, 0]];
    function dot(v) { return '<span class="p2-dot' + (v ? '' : ' is-off') + '"></span>'; }
    return '<div class="crm-card p2-table"><div class="crm-scroll"><table class="crm-table"><thead><tr><th>직원</th><th>역할</th><th>문의 보기</th><th>단가 보기</th><th>견적 보내기</th><th>직원 관리</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + dot(r[2]) + '</td><td>' + dot(r[3]) + '</td><td>' + dot(r[4]) + '</td><td>' + dot(r[5]) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div><p class="p2-note">단가처럼 회사 안에서만 봐야 하는 정보는 권한이 있는 사람에게만 보입니다. 누가 무엇을 했는지는 기록으로 남습니다.</p>';
  }

  function renderDetail() {
    var x = picked && one(picked);
    $('drawer').hidden = !x;
    if (!x) return;
    var total = form.kw * form.price;
    var h = '<div class="p2-dh"><div><h2>' + esc(x.name) + '</h2><p>' + esc(x.from) + '로 들어온 문의 · ' + esc(x.day) + '</p></div><button type="button" class="p2-close" id="close">닫기</button></div>';
    h += '<ol class="p2-steps">' + STEPS.map(function (n, i) { return '<li class="' + (i < x.step ? 'is-done' : i === x.step ? 'is-now' : '') + '">' + esc(n) + '</li>'; }).join('') + '</ol>';
    h += '<dl class="p2-info"><div><dt>건물</dt><dd>' + esc(x.kind) + '</dd></div><div><dt>지역</dt><dd>' + esc(x.region) + '</dd></div><div><dt>희망 용량</dt><dd>' + x.kw + 'kW</dd></div><div><dt>단계</dt><dd>' + esc(STEPS[x.step]) + '</dd></div></dl>';
    h += '<h3 class="crm-h3">담당자</h3><div class="p2-rowf"><select class="crm-input" id="who" aria-label="담당자"><option value="">정해지지 않음</option>' +
      WHO.map(function (w) { return '<option' + (x.who === w ? ' selected' : '') + '>' + w + '</option>'; }).join('') + '</select><button type="button" class="crm-btn crm-btn--line" id="btnWho">담당 정하기</button></div>';
    h += '<h3 class="crm-h3">통화 메모</h3><ul class="p2-memo">' + (x.memos.map(function (m) { return '<li><b>' + esc(m.text) + '</b><span>' + esc(m.who) + '</span></li>'; }).join('') || '<li><span>남긴 메모가 없습니다.</span></li>') + '</ul>' +
      '<div class="p2-rowf"><input class="crm-input" id="memo" value="지붕 면적과 한전 계약 명의를 확인하기로 함." aria-label="통화 메모"><button type="button" class="crm-btn crm-btn--line" id="btnMemo">메모 남기기</button></div>';
    h += '<h3 class="crm-h3">견적서 작성</h3><div class="p2-quote">' +
      '<div><label class="crm-label" for="kw">설비 용량 (kW)</label><input class="crm-input" id="kw" type="number" min="1" max="3000" value="' + form.kw + '" inputmode="numeric"></div>' +
      '<div><label class="crm-label" for="price">kW당 단가</label><select class="crm-input" id="price">' +
      [950000, 1000000, 1100000, 1200000].map(function (p) { return '<option value="' + p + '"' + (p === form.price ? ' selected' : '') + '>' + p.toLocaleString('ko-KR') + '원</option>'; }).join('') + '</select></div></div>' +
      '<p class="p2-total"><span>공사금액 ' + won(total) + '<br>부가세 ' + won(total * 0.1) + '</span><strong>' + won(total * 1.1) + '</strong></p>' +
      '<div class="crm-actions"><button type="button" class="crm-btn crm-btn--primary" id="btnQuote">' + (x.quoted ? '견적서 다시 보내기' : '견적서 보내기') + '</button></div>';
    $('detail').innerHTML = h;
  }

  function updateGuide() {
    var no, text, target;
    if (!did.menu) { no = 1; text = '왼쪽(위) 메뉴에서 [문의 · 고객]을 눌러 보세요.'; target = '[data-view="leads"]'; }
    else if (!did.pick) { no = 2; text = '담당 없는 문의의 [열기]를 눌러 보세요.'; target = '.p2-open[data-id="a"]'; if (view !== 'leads') text = '[문의 · 고객] 메뉴로 가서 담당 없는 문의를 열어 보세요.'; }
    else if (!did.who) { no = 3; text = '담당자를 고르고 [담당 정하기]를 눌러 보세요. 그 사람의 할 일로 넘어갑니다.'; target = '#btnWho'; }
    else if (!did.memo) { no = 4; text = '[메모 남기기]를 눌러 보세요. 통화 내용이 기록으로 남습니다.'; target = '#btnMemo'; }
    else if (!did.quote) { no = 5; text = '[견적서 보내기]를 눌러 보세요.'; target = '#btnQuote'; }
    else if (!did.back) { no = 6; text = '[대시보드]로 돌아가 보세요. 방금 한 일이 숫자와 기록에 반영돼 있습니다.'; target = '[data-view="dash"]'; }
    else { no = 7; text = '누가 맡았고 어디까지 갔는지가 이렇게 남습니다. [일정], [직원 · 권한]도 눌러 보세요.'; target = null; }
    if (no >= 3 && no <= 5 && !picked) { text = '[문의 · 고객]에서 문의를 다시 열어 주세요.'; target = '.p2-open'; }
    $('guideNo').textContent = no;
    $('guideText').textContent = text;
    Array.prototype.forEach.call(document.querySelectorAll('.is-hint'), function (el) { el.classList.remove('is-hint'); });
    var el = target && document.querySelector(target);
    if (el) el.classList.add('is-hint');
  }
  function render() {
    $('crumb').innerHTML = esc(VIEWS[view][0]) + ' &rsaquo; ' + esc(VIEWS[view][1]);
    $('title').textContent = VIEWS[view][1];
    $('view').innerHTML = { dash: dash, leads: leads, quotes: quotes, cal: cal, staff: staff }[view]();
    Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (b) { b.classList.toggle('is-on', b.getAttribute('data-view') === view); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-w]'), function (el) { el.style.width = el.getAttribute('data-w') + '%'; });
    var none = count(function (x) { return !x.who; });
    $('badge').textContent = none || '';
    renderDetail();
    updateGuide();
  }

  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 2400);
  }
  function log(who, text) { feed.unshift([who, text, '방금']); feed = feed.slice(0, 6); }

  document.addEventListener('click', function (e) {
    if (e.target.id === 'drawer') { picked = null; render(); return; }
    var t = e.target.closest('button');
    if (!t) return;
    if (t.hasAttribute('data-view')) {
      view = t.getAttribute('data-view'); picked = null;
      if (view === 'leads') did.menu = true;
      if (view === 'dash' && did.quote) did.back = true;
      render(); window.scrollTo(0, 0); return;
    }
    if (t.hasAttribute('data-tab')) { tab = t.getAttribute('data-tab'); render(); return; }
    if (t.hasAttribute('data-toast')) { toast(t.getAttribute('data-toast')); return; }
    if (t.hasAttribute('data-id')) { picked = t.getAttribute('data-id'); did.pick = true; form.kw = one(picked).kw; render(); return; }
    if (t.id === 'close') { picked = null; render(); return; }
    if (t.id === 'reset') { init(); $('search').value = ''; render(); window.scrollTo(0, 0); return; }
    var x = picked && one(picked);
    if (!x) return;
    if (t.id === 'btnWho') {
      var w = $('who').value || WHO[1];
      x.who = w; did.who = true; log('담당 가', x.name + ' 문의를 ' + w + '에게 맡겼습니다'); render(); toast(w + '의 할 일로 넘겼습니다 (시안)'); return;
    }
    if (t.id === 'btnMemo') {
      var text = $('memo').value.trim();
      if (!text) { toast('메모 내용을 적어 주세요'); return; }
      x.memos.push({ who: x.who || '담당 미정', text: text });
      if (x.step === 0) x.step = 1;
      did.memo = true; log(x.who || '담당 미정', x.name + ' 통화 메모를 남겼습니다'); render(); toast('메모를 남겼습니다 (시안)'); return;
    }
    if (t.id === 'btnQuote') {
      x.quoted = Math.round(form.kw * form.price * 1.1); if (x.step < 2) x.step = 2;
      if (!x.who) x.who = WHO[1];
      did.quote = true; log(x.who, x.name + '에 견적서를 보냈습니다'); render(); toast('견적서를 보냈습니다 (시안)'); return;
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'kw') { form.kw = Math.min(3000, Math.max(1, Math.round(Number(e.target.value) || 100))); renderDetail(); updateGuide(); }
    if (e.target.id === 'price') { form.price = Number(e.target.value); renderDetail(); updateGuide(); }
  });
  $('search').addEventListener('input', function () { if (view !== 'leads') { view = 'leads'; did.menu = true; } render(); });

  if (/^https?:$/.test(location.protocol) && /\/demo2\/(index\.html)?$/.test(location.pathname)) $('back').hidden = false;
  init();
  var m = /[?&]view=(dash|leads|quotes|cal|staff)/.exec(location.search);
  if (m) { view = m[1]; if (view === 'leads') did.menu = true; }
  var p = /[?&]id=([a-h])/.exec(location.search);
  if (p) { view = 'leads'; did.menu = true; picked = p[1]; did.pick = true; }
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
