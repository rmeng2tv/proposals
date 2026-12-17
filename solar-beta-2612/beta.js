(function () {
  // 업무 시스템 베타 예상 화면. 가상 현장 6곳, 단계는 docs/research/work-process-20261217.md 3장의 0~12단계.
  var STAGES = ['영업', '발전사업허가', '사업자등록', '개발행위허가', 'PPA 접수', '공사계획신고', '시공', '사용전검사', 'PPA 계약 · 상업운전', '준공검사', '사업개시신고', '설비확인', '사후관리'];
  var COLS = [['영업', [0]], ['인허가', [1, 2, 3]], ['한전 접수', [4]], ['공사', [5, 6, 7]], ['준공 · 개시', [8, 9, 10, 11]]];
  var DOCS = {
    0: ['계약서', '배치도', '견적서'],
    1: ['전기사업허가신청서', '사업계획서', '토지 · 건물 서류', '허가증'],
    2: ['사업자등록증'],
    3: ['개발행위허가 신청서', '구조검토서', '개발행위 허가서'],
    4: ['PPA 신청서', '단선결선도', '인버터 성적서', 'PPA 접수증'],
    5: ['공사계획서', '감리배치확인서', '공사계획 신고필증'],
    6: ['감리보고서', '공사 사진'],
    7: ['사용전검사 신청서', '사용전검사 확인증'],
    8: ['상업운전개시확인서'], 9: ['준공검사필증'], 10: ['사업개시신고 수리'], 11: ['설비확인서']
  };
  var VIEWS = { board: ['현장', '진행판'], sites: ['현장', '현장 대장'], docs: ['현장', '서류함'], quotes: ['영업', '견적'], ads: ['마케팅', '광고 성과 분석'], staff: ['관리', '직원'] };
  // 네이버 검색광고 키워드 보고서를 올렸다고 가정한 가상 값 (최근 4주): 키워드, 브랜드, 노출, 클릭, 비용, 문의, 계약
  var ADS = [
    ['축사 지붕 태양광', '원솔라', 18400, 412, 1236000, 9, 1],
    ['초경량 태양광 모듈', '원솔라', 9200, 268, 643000, 6, 1],
    ['지붕 태양광 설치', '원솔라', 26100, 371, 1187000, 4, 0],
    ['태양광 수익 계산', '원솔라', 31500, 505, 808000, 2, 0],
    ['공장 지붕 태양광', '재경', 12800, 296, 977000, 5, 1],
    ['대전 태양광 업체', '재경', 6300, 214, 535000, 7, 1],
    ['태양광 발전소 분양', '재경', 22700, 318, 1145000, 1, 0]
  ];
  var WEEKS = [['11월 4주', 1510000, 6], ['12월 1주', 1680000, 8], ['12월 2주', 1730000, 9], ['12월 3주', 1611000, 11]];
  var SOURCES = [['네이버 광고', 34], ['홈페이지 검색 (광고 아님)', 9], ['블로그', 6], ['소개 · 지인', 5]];
  var QUOTE_URL = '../solar-quote-2612/quote.html';

  function fresh() {
    return [
      { id: 'a', name: '햇살농장 태양광발전소', brand: '원솔라', owner: '김정호', region: '충남 서천군', roof: '축사 지붕', kw: 99.84, module: '초경량 520W × 192매', inv: '100kW × 1', stage: 0, next: '견적서 보내기', due: null, who: '박유영 이사', miss: [] },
      { id: 'b', name: '금강 1호 태양광', brand: '재경', owner: '이○○', region: '충남 부여군', roof: '창고 지붕', kw: 199.8, module: '540W × 370매', inv: '100kW × 2', stage: 1, next: '허가증 받기 (군청 처리 중)', due: 12, who: '담당 가', miss: ['허가증'] },
      { id: 'c', name: '청양 바람 태양광', brand: '원솔라', owner: '박○○', region: '충남 청양군', roof: '축사 지붕', kw: 99.36, module: '초경량 520W × 191매', inv: '100kW × 1', stage: 4, next: '기술검토비 납부 (안 내면 접수 취소)', due: 3, who: '담당 나', miss: ['PPA 접수증'] },
      { id: 'd', name: '논산 3호 태양광', brand: '재경', owner: '최○○', region: '충남 논산시', roof: '공장 지붕', kw: 480.6, module: '540W × 890매', inv: '125kW × 4', stage: 5, next: '감리배치확인서 받기 (외주)', due: 7, who: '담당 가', miss: ['감리배치확인서', '공사계획 신고필증'] },
      { id: 'e', name: '공주 해오름 태양광', brand: '재경', owner: '정○○', region: '충남 공주시', roof: '공장 지붕', kw: 299.7, module: '540W × 555매', inv: '100kW × 3', stage: 6, next: '시공 2주차, 감리 사진 올리기', due: null, who: '담당 다', miss: ['감리보고서'] },
      { id: 'f', name: '세종 한빛 태양광', brand: '원솔라', owner: '한○○', region: '세종시', roof: '창고 지붕', kw: 259.2, module: '초경량 520W × 498매', inv: '125kW × 2', stage: 10, next: '사업개시신고 (사용전검사 뒤 1개월 안)', due: 9, who: '담당 나', miss: ['사업개시신고 수리'] }
    ];
  }
  var QUOTES0 = [
    { site: 'a', no: 'OS-2612-001', amount: 96000000, state: '작성 끝', log: '12-17 박유영 이사 작성' },
    { site: 'c', no: 'OS-2611-014', amount: 108900000, state: '열어 봄', log: '11-20 보냄 · 11-20 14:02 고객이 열어 봄' },
    { site: 'b', no: 'JK-2610-008', amount: 219780000, state: '계약', log: '10-15 보냄 · 10-28 계약' }
  ];
  var STAFF = [
    ['박유영 이사', '재경 · 원솔라', '관리자', '모든 현장, 단가, 직원 관리'],
    ['담당 가', '재경에너지', '인허가', '맡은 현장, 서류함'],
    ['담당 나', '원솔라솔루션', '영업 · 인허가', '맡은 현장, 견적 작성 · 발송'],
    ['담당 다', '재경에너지', '시공', '맡은 현장, 공사 사진 · 서류 올리기']
  ];

  var sites, quotes, view, brand, docSite;
  function init() { sites = fresh(); quotes = QUOTES0.map(function (q) { return Object.assign({}, q); }); view = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'board'; brand = 'all'; docSite = 'd'; }

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function one(id) { return sites.filter(function (x) { return x.id === id; })[0]; }
  function shown() { return sites.filter(function (x) { return brand === 'all' || x.brand === brand; }); }
  function tag(x) { return '<span class="bt-tag' + (x.brand === '원솔라' ? ' is-one' : '') + '">' + esc(x.brand) + '</span>'; }
  function dday(x) { return x.due == null ? '' : '<span class="bt-dday' + (x.due <= 7 ? ' is-hot' : '') + '">D-' + x.due + '</span>'; }
  function won(n) { return n.toLocaleString('ko-KR') + '원'; }
  function toast(t) { var el = $('toast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('is-on'); }, 2400); }

  function board() {
    var list = shown(), hot = list.filter(function (x) { return x.due != null && x.due <= 7; });
    var miss = list.reduce(function (a, x) { return a + x.miss.length; }, 0);
    var kpi = '<div class="p2-kpi">' +
      '<div><p>진행 중 현장</p><strong>' + list.length + '곳</strong><small>' + list.reduce(function (a, x) { return a + x.kw; }, 0).toFixed(0) + 'kW</small></div>' +
      '<div class="is-warn"><p>7일 안에 기한</p><strong>' + hot.length + '곳</strong><small>' + esc(hot.map(function (x) { return x.name.split(' ')[0]; }).join(', ') || '없음') + '</small></div>' +
      '<div><p>아직 없는 서류</p><strong>' + miss + '건</strong><small>서류함에서 확인</small></div>' +
      '<div><p>이번 달 견적</p><strong>' + quotes.length + '건</strong><small>' + quotes.filter(function (q) { return q.state === '열어 봄'; }).length + '건 고객이 열어 봄</small></div></div>';
    var cols = COLS.map(function (c) {
      var inCol = list.filter(function (x) { return c[1].indexOf(x.stage) >= 0; });
      return '<div class="bt-col"><h2>' + c[0] + '<small>' + inCol.length + '</small></h2>' + (inCol.map(function (x) {
        return '<button type="button" class="bt-card" data-open="' + x.id + '">' + tag(x) + ' ' + dday(x) + '<b>' + esc(x.name) + '</b><span>' + esc(STAGES[x.stage]) + ' · ' + x.kw + 'kW · ' + esc(x.who) + '</span><span class="bt-next">' + esc(x.next) + '</span></button>';
      }).join('') || '<p class="bt-empty">없음</p>') + '</div>';
    }).join('');
    return kpi + '<div class="bt-cols">' + cols + '</div><p class="p2-note"><b>기한 규칙</b>은 단계마다 미리 넣어 둡니다. 예: 한전이 기술검토비를 청구하면 20일 + 7일 안에 내야 하고, 넘기면 접수가 취소되고 1개월 동안 다시 접수할 수 없습니다. 기한 7일 전부터 빨갛게 표시됩니다.</p>';
  }

  function sitesView() {
    var rows = shown().map(function (x) {
      return '<tr><td>' + tag(x) + '</td><td><b>' + esc(x.name) + '</b><small>' + esc(x.owner) + ' 사업주</small></td><td class="hide-m">' + esc(x.region) + '<small>' + esc(x.roof) + '</small></td><td>' + x.kw + 'kW</td><td>' + esc(STAGES[x.stage]) + '</td><td class="hide-m">' + esc(x.who) + '</td><td><button type="button" class="p2-open" data-open="' + x.id + '">열기</button></td></tr>';
    }).join('');
    return '<div class="crm-card p2-table"><table class="crm-table"><thead><tr><th>브랜드</th><th>발전소</th><th class="hide-m">지역</th><th>용량</th><th>단계</th><th class="hide-m">담당</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="p2-note">현장 하나에 사업주, 용량, 사양, 단계 기록, 서류가 모두 붙습니다. 재경에너지와 원솔라 현장이 같은 표에 있고, 위의 버튼으로 나눠 봅니다.</p>';
  }

  function detail(id) {
    var x = one(id), bars = STAGES.map(function (s, i) { return '<li class="' + (i < x.stage ? 'is-done' : i === x.stage ? 'is-now' : '') + '" title="' + esc(s) + '"></li>'; }).join('');
    var recs = [];
    for (var i = 1; i < x.stage && i <= 8; i++) recs.push('<li><span>' + esc(STAGES[i]) + '</span>완료 · 번호와 날짜 기록됨</li>');
    $('detail').innerHTML = '<div class="p2-dh"><div>' + tag(x) + '<h2>' + esc(x.name) + '</h2><p>' + esc(x.region) + ' · ' + esc(x.roof) + '</p></div><button type="button" class="p2-close" data-close>닫기</button></div>' +
      '<ol class="bt-stage">' + bars + '</ol><p class="bt-stagename">지금 단계: <b>' + esc(STAGES[x.stage]) + '</b> ' + dday(x) + '</p>' +
      '<dl class="p2-info"><div><dt>사업주</dt><dd>' + esc(x.owner) + '</dd></div><div><dt>담당</dt><dd>' + esc(x.who) + '</dd></div>' +
      '<div><dt>허가 용량</dt><dd>' + x.kw + 'kW</dd></div><div><dt>시설 용량</dt><dd>' + x.kw + 'kW</dd></div>' +
      '<div><dt>모듈</dt><dd>' + esc(x.module) + '</dd></div><div><dt>인버터</dt><dd>' + esc(x.inv) + '</dd></div></dl>' +
      '<h3 class="crm-h3 p2-mt">다음 할 일</h3><p class="p2-note">' + esc(x.next) + '</p>' +
      '<h3 class="crm-h3 p2-mt">단계 기록</h3><ul class="bt-rec">' + (recs.join('') || '<li><span>-</span>아직 기록 없음</li>') + '</ul>' +
      '<div class="p2-rowf"><button type="button" class="crm-btn crm-btn--line" data-goto-docs="' + x.id + '">서류함 열기</button>' + (x.stage === 0 ? '<button type="button" class="crm-btn crm-btn--primary" data-goto="quotes">견적으로</button>' : '') + '</div>';
    $('drawer').hidden = false;
  }

  function docsView() {
    var list = shown(); if (!list.some(function (x) { return x.id === docSite; })) docSite = list[0].id;
    var x = one(docSite);
    var tabs = '<div class="p2-tabs">' + list.map(function (s) { return '<button type="button" data-doc="' + s.id + '"' + (s.id === docSite ? ' class="is-on"' : '') + '>' + esc(s.name.split(' ')[0]) + '<b>' + s.miss.length + '</b></button>'; }).join('') + '</div>';
    var body = '';
    for (var st = 0; st <= Math.min(x.stage, 11); st++) {
      body += '<p class="bt-grp">' + st + '. ' + esc(STAGES[st]) + '</p><ul class="crm-card bt-docs">' + DOCS[st].map(function (d) {
        var miss = x.miss.indexOf(d) >= 0;
        return '<li class="' + (miss ? 'is-miss' : '') + '"><div>' + esc(d) + '<small>' + (miss ? '아직 없음' : '올린 날 2026-' + (10 + st % 3) + '-0' + (st % 9 + 1)) + '</small></div>' + (miss ? '<span class="bt-need">받아야 함</span>' : '<span class="bt-file">PDF 보기</span>') + '</li>';
      }).join('') + '</ul>';
    }
    return tabs + body + '<p class="p2-note">현장마다 단계별로 필요한 서류가 정해져 있어, 빠진 서류가 바로 보입니다. 같은 제품 인증서는 한 번 올리면 여러 현장에서 같이 씁니다.</p>';
  }

  function quotesView() {
    var rows = quotes.map(function (q, i) {
      var x = one(q.site), chip = { '작성 끝': 'is-wait', '보냄': 'is-go', '열어 봄': 'is-q', '계약': 'is-ok' }[q.state];
      return '<tr><td>' + tag(x) + '</td><td><b>' + esc(x.name) + '</b><small>' + esc(q.no) + '</small></td><td>' + won(q.amount) + '<small>부가세 별도</small></td><td><span class="crm-chip ' + chip + '">' + esc(q.state) + '</span><p class="bt-log">' + esc(q.log) + '</p></td>' +
        '<td><div class="bt-act"><a href="' + QUOTE_URL + '" target="_blank" rel="noopener">견적서 보기</a>' + (q.state === '작성 끝' ? '<button type="button" data-send="' + i + '">메일로 보내기</button>' : '') + '</div></td></tr>';
    }).join('');
    return '<div class="crm-card p2-table"><table class="crm-table"><thead><tr><th>브랜드</th><th>현장 · 견적번호</th><th>공급가액</th><th>상태</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="p2-note"><b>견적서 작성과 발송:</b> 현장 대장의 값(발전소 이름, 주소, 용량, 모듈)이 견적서에 자동으로 들어가고, 품목과 단가만 입력합니다. 메일로 보내면 고객은 "견적서 보기" 버튼으로 휴대폰에서 바로 열고, 보낸 날짜와 열어 본 시각이 여기에 남습니다.</p>';
  }

  function adsView() {
    var list = ADS.filter(function (a) { return brand === 'all' || a[1] === brand; });
    var sum = function (i) { return list.reduce(function (s, a) { return s + a[i]; }, 0); };
    var cost = sum(4), clicks = sum(3), leads = sum(5), deals = sum(6);
    var man = function (n) { return Math.round(n / 10000).toLocaleString('ko-KR') + '만 원'; };
    var kpi = '<div class="p2-kpi">' +
      '<div><p>광고비 (최근 4주)</p><strong>' + man(cost) + '</strong><small>클릭 ' + clicks.toLocaleString('ko-KR') + '회</small></div>' +
      '<div><p>광고로 온 문의</p><strong>' + leads + '건</strong><small>전화 · 문의 접수</small></div>' +
      '<div><p>문의 1건당 광고비</p><strong>' + (leads ? man(cost / leads) : '-') + '</strong><small>낮을수록 좋음</small></div>' +
      '<div><p>계약까지 간 문의</p><strong>' + deals + '건</strong><small>견적 메뉴와 연결</small></div></div>';
    var rows = list.slice().sort(function (a, b) { return (a[5] ? a[4] / a[5] : 1e12) - (b[5] ? b[4] / b[5] : 1e12); }).map(function (a) {
      var cpl = a[5] ? a[4] / a[5] : 0, bad = !a[5] || cpl > 400000;
      return '<tr><td>' + tag({ brand: a[1] }) + '</td><td><b>' + esc(a[0]) + '</b></td><td class="hide-m">' + a[2].toLocaleString('ko-KR') + '</td><td>' + a[3] + '<small>' + (a[3] / a[2] * 100).toFixed(1) + '%</small></td><td>' + won(a[4]) + '</td><td>' + a[5] + '건</td><td class="' + (bad ? 'bt-bad' : 'bt-good') + '">' + (a[5] ? won(Math.round(cpl)) : '문의 없음') + '</td></tr>';
    }).join('');
    var max = Math.max.apply(null, WEEKS.map(function (w) { return w[1]; }));
    var bars = WEEKS.map(function (w) { return '<li><span>' + w[0] + '</span><i style="width:' + Math.round(w[1] / max * 100) + '%"></i><b>' + man(w[1]) + ' · 문의 ' + w[2] + '건</b></li>'; }).join('');
    var tot = SOURCES.reduce(function (s, x) { return s + x[1]; }, 0);
    var src = SOURCES.map(function (x) { return '<li><span>' + esc(x[0]) + '</span><i style="width:' + Math.round(x[1] / tot * 100) + '%"></i><b>' + x[1] + '건</b></li>'; }).join('');
    return kpi + '<div class="crm-card p2-table bt-mt"><table class="crm-table"><thead><tr><th>브랜드</th><th>키워드</th><th class="hide-m">노출</th><th>클릭 · 클릭률</th><th>광고비</th><th>문의</th><th>문의 1건당</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="bt-two"><div class="crm-card bt-chart"><h3 class="crm-h3">주별 광고비와 문의</h3><ul class="bt-bars">' + bars + '</ul></div>' +
      '<div class="crm-card bt-chart"><h3 class="crm-h3">문의는 어디서 왔나 (전체)</h3><ul class="bt-bars is-src">' + src + '</ul></div></div>' +
      '<p class="p2-note"><b>광고 성과 분석:</b> 네이버 검색광고에서 내려받은 보고서 파일을 올리면 키워드별 광고비와 클릭이 정리되고, 홈페이지 문의와 견적 · 계약 기록이 붙어 "어느 키워드가 문의와 계약을 만들었는지"가 보입니다. 문의 1건당 광고비가 높은 키워드는 빨갛게 표시해, 줄이거나 끌 키워드를 고르기 쉽게 합니다.</p>';
  }

  function staffView() {
    return '<div class="crm-card p2-table"><table class="crm-table"><thead><tr><th>이름</th><th>소속</th><th>역할</th><th class="hide-m">볼 수 있는 것</th></tr></thead><tbody>' +
      STAFF.map(function (s) { return '<tr><td><span class="p2-who"><i>' + esc(s[0].slice(0, 1) === '담' ? s[0].slice(-1) : s[0].slice(0, 1)) + '</i>' + esc(s[0]) + '</span></td><td>' + esc(s[1]) + '</td><td>' + esc(s[2]) + '</td><td class="hide-m">' + esc(s[3]) + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="p2-note">재경에너지와 원솔라 직원이 각자 로그인해서 같은 시스템을 씁니다. 단가와 직원 관리는 관리자만 봅니다.</p>';
  }

  function render() {
    $('crumb').textContent = VIEWS[view][0]; $('title').textContent = VIEWS[view][1];
    $('view').innerHTML = { board: board, sites: sitesView, docs: docsView, quotes: quotesView, ads: adsView, staff: staffView }[view]();
    document.querySelectorAll('.crm-menu[data-view]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-view') === view); });
    document.querySelectorAll('[data-brand]').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-brand') === brand); });
    $('badge').textContent = sites.filter(function (x) { return x.due != null && x.due <= 7; }).length || '';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button,[data-close]'); if (!t) { if (e.target.id === 'drawer') $('drawer').hidden = true; return; }
    if (t.dataset.view) { view = t.dataset.view; $('drawer').hidden = true; render(); }
    else if (t.dataset.brand) { brand = t.dataset.brand; render(); }
    else if (t.dataset.open) detail(t.dataset.open);
    else if (t.hasAttribute('data-close')) $('drawer').hidden = true;
    else if (t.dataset.gotoDocs) { docSite = t.dataset.gotoDocs; view = 'docs'; $('drawer').hidden = true; render(); }
    else if (t.dataset.goto) { view = t.dataset.goto; $('drawer').hidden = true; render(); }
    else if (t.dataset.doc) { docSite = t.dataset.doc; render(); }
    else if (t.dataset.send) { var q = quotes[+t.dataset.send]; q.state = '보냄'; q.log += ' · 12-17 메일 보냄'; one('a').next = '고객 답 기다리기 (보낸 지 0일)'; render(); toast('예상 화면이라 실제로 보내지는 않습니다'); }
    else if (t.id === 'reset') { init(); $('drawer').hidden = true; render(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('drawer').hidden = true; });

  init(); render();
})();
