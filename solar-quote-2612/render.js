/* 네 화면 공용: data-v="키" 칸에 값을 넣고, 화면별 표를 그린다 */
(function () {
  var S = window.Sample, SITE = S.SITE, T = S.totals(), R = T.calc;
  var e = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var V = {
    brand: SITE.brand, brandEn: SITE.brandEn, phone: SITE.phone, bizNo: SITE.bizNo, ceo: SITE.ceo, addr: SITE.addr,
    quoteNo: SITE.quoteNo, issued: SITE.issued, validDays: SITE.validDays + '일',
    customer: SITE.customer, owner: SITE.owner, siteAddr: SITE.siteAddr, roof: SITE.roof, staff: SITE.staff,
    model: SITE.module.model, watt: SITE.module.watt + 'W', count: SITE.module.count + '매',
    kw: T.kw.toFixed(2) + 'kW', inverter: SITE.inverter,
    supply: S.won(T.supply), vat: S.won(T.vat), total: S.won(T.total),
    supplyMan: S.man(T.supply), totalMan: S.man(T.total), perKw: S.man(T.perKw),
    hangul: '일금 ' + S.hangulWon(T.supply) + '원정', hangulTotal: '일금 ' + S.hangulWon(T.total) + '원정',
    weight: T.weightKg.toLocaleString('ko-KR') + 'kg', kgPerM2: SITE.module.kgPerM2 + 'kg',
    asOf: SITE.asOf
  };
  if (R) {
    V.gen1 = Math.round(R.gen1 / 1000).toLocaleString('ko-KR') + 'MWh';
    V.genKwh = Math.round(R.gen1).toLocaleString('ko-KR') + 'kWh';
    V.revenue1 = S.man(R.revenue1);
    V.net20 = (R.net20 / 100000000).toFixed(1) + '억 원';
    V.net20Man = S.man(R.net20);
    V.payback = R.payback + '년';
    V.area = Math.round(R.roofArea).toLocaleString('ko-KR') + '㎡';
  }
  document.querySelectorAll('[data-v]').forEach(function (el) {
    var k = el.getAttribute('data-v');
    if (V[k] !== undefined) el.textContent = V[k];
  });

  var page = document.body.getAttribute('data-page');

  // ---------- 견적서 (A4 두 장: 고객용 견적서 + 기관 제출용 비용산출내역서) ----------
  if (page === 'quote') {
    var rows = '';
    SITE.items.forEach(function (it, i) {
      var amt = it.qty * it.price;
      rows += '<tr><td class="c">' + (i + 1) + '</td><td>' + e(it.name) + (it.spec ? '<small>' + e(it.spec) + '</small>' : '') + '</td>' +
        '<td class="n">' + it.qty + '</td><td class="c">' + e(it.unit) + '</td><td class="n">' + (it.price ? it.price.toLocaleString('ko-KR') : '-') +
        '</td><td class="n">' + (amt ? amt.toLocaleString('ko-KR') : '-') + '</td></tr>';
    });
    document.getElementById('qRows').innerHTML = rows;

    // 산출내역서: 같은 줄을 소분류로 묶고 천원 단위로
    var groups = {};
    SITE.items.forEach(function (it) { (groups[it.cat] = groups[it.cat] || []).push(it); });
    var big = { '기자재비': '직접비', '시공비': '직접비', '간접비': '간접비' };
    var c = '', direct = 0, first = true, prevBig = '';
    var k = function (n) { return n ? n.toLocaleString('ko-KR') : '-'; };
    ['기자재비', '시공비', '간접비'].forEach(function (cat) {
      var sub = 0;
      groups[cat].forEach(function (it, i) {
        var amt = it.qty * it.price / 1000; sub += amt;
        var showBig = i === 0 && big[cat] !== prevBig;
        c += '<tr><td class="cl">' + (first ? '순공사비' : '') + '</td><td class="cl">' + (showBig ? big[cat] : '') + '</td><td class="cl">' + (i === 0 && cat !== big[cat] ? cat : '') + '</td><td>' + e(it.name) +
          '</td><td class="n">' + it.qty + '</td><td class="n">' + k(it.price / 1000) + '</td><td class="n">' + k(amt) + '</td></tr>';
        first = false; prevBig = big[cat];
      });
      if (big[cat] === '직접비') direct += sub;
      c += '<tr class="sub"><td colspan="6">' + cat + ' 소계</td><td class="n">' + sub.toLocaleString('ko-KR') + '</td></tr>';
    });
    document.getElementById('cRows').innerHTML = c;
    document.getElementById('cDirect').textContent = direct.toLocaleString('ko-KR');
    document.getElementById('cTotal').textContent = (T.supply / 1000).toLocaleString('ko-KR');
    var btn = document.getElementById('btnPrint');
    if (btn) btn.addEventListener('click', function () { window.print(); });
  }

  // ---------- 제안서 ----------
  if (page === 'proposal' && R) {
    // 지붕 배치 (192매 = 16열 × 12줄, 축사 두 동이라 가운데 통로)
    var roof = '';
    for (var y = 0; y < 12; y++) for (var x = 0; x < 16; x++) {
      var gx = 14 + x * 30 + (x >= 8 ? 20 : 0), gy = 18 + y * 16;
      roof += '<rect x="' + gx + '" y="' + gy + '" width="28" height="14" rx="1.5"/>';
    }
    document.getElementById('roofMods').innerHTML = roof;

    var max = Math.max.apply(null, R.monthly);
    var bars = '';
    R.monthly.forEach(function (v, i) {
      bars += '<li><span class="bar" data-h="' + Math.round(v / max * 100) + '"><b>' + (v / 1000).toFixed(1) + '</b></span><i>' + (i + 1) + '월</i></li>';
    });
    var ul = document.getElementById('months');
    ul.innerHTML = bars;
    ul.querySelectorAll('.bar').forEach(function (b) { b.style.height = b.getAttribute('data-h') + '%'; });

    var yr = '';
    [1, 5, 10, 15, 20].forEach(function (n) {
      var row = R.rows[n - 1];
      yr += '<tr><td>' + n + '년차</td><td class="n">' + Math.round(row.gen).toLocaleString('ko-KR') + '</td><td class="n">' + S.man(row.revenue) +
        '</td><td class="n' + (row.cum >= 0 ? ' plus' : '') + '">' + (row.cum < 0 ? '-' : '') + S.man(Math.abs(row.cum)) + '</td></tr>';
    });
    document.getElementById('years').innerHTML = yr;
  }

  // ---------- 진행 현황 ----------
  if (page === 'status') {
    var done = 0, h = '', now = null;
    SITE.steps.forEach(function (s, i) {
      if (s.state === 'done') done++;
      if (s.state === 'now') now = s;
      h += '<li class="is-' + s.state + '"><span class="no">' + (i + 1) + '</span><div><p class="nm">' + e(s.name) + '<span class="who">' + e(s.who) + '</span></p>' +
        '<p class="dt">' + e(s.date) + (s.state === 'done' ? ' 완료' : '') + '</p>' + (s.note ? '<p class="nt">' + e(s.note) + '</p>' : '') +
        (s.ask ? '<p class="ask"><b>대표님이 준비하실 것</b>' + e(s.ask) + '</p>' : '') + '</div></li>';
    });
    document.getElementById('steps').innerHTML = h;
    document.getElementById('doneCount').textContent = done + ' / ' + SITE.steps.length;
    document.getElementById('nowName').textContent = now ? now.name : '';
    document.getElementById('progress').style.width = Math.round(done / SITE.steps.length * 100) + '%';
  }
})();
