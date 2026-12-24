// 예상 수익 계산 시안의 화면 동작. 계산은 calc.js (SolarCalc), 여기는 고른 값을 읽어 다시 그리기만 한다.
(function () {
  'use strict';
  var C = window.SolarCalc;
  var $ = function (id) { return document.getElementById(id); };
  var KW_MIN = 1, KW_MAX = 3000;

  // 쉼표·공백을 빼고 숫자로. 숫자가 아니면 null
  function num(text) {
    var v = parseFloat(String(text).replace(/[,\s]/g, ''));
    return isFinite(v) ? v : null;
  }
  function between(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function picked(name) { return document.querySelector('input[name="' + name + '"]:checked').value; }
  function comma(v) { return Math.round(v).toLocaleString('ko-KR'); }
  function won(v) {
    var man = Math.round(v / 10000);
    if (man < 1) return comma(v) + '원';
    var eok = Math.floor(man / 10000), rest = man % 10000;
    return '약 ' + (eok ? eok + '억 ' : '') + (rest || !eok ? comma(rest) + '만 ' : '') + '원';
  }

  var kw = 100;   // 마지막으로 받아들인 용량 (잘못된 입력이면 이 값을 그대로 쓴다)

  // 지금 화면에서 고른 값. over 로 한 항목만 바꿔 볼 수 있다 (선택지 옆 금액용).
  function state(over) {
    var s = {
      kw: kw,
      type: picked('type'),
      hours: picked('hours'),
      mode: picked('mode'),
      weight: picked('weight'),
      cut: picked('cut')
    };
    if (over) s[over[0]] = over[1];
    var hours = s.hours === 'custom' ? num($('cd-hours-custom').value) : parseFloat(s.hours);
    var cut = s.cut === 'custom' ? num($('cd-cut-custom').value) : 0;
    s.hoursValue = hours !== null && hours > 0 && hours <= 24 ? hours : null;
    s.cutValue = cut !== null && cut >= 0 && cut < 100 ? cut : null;
    s.smp = num($('cd-smp').value);
    s.rec = num($('cd-rec').value);
    s.price = num($('cd-price').value);
    s.weightValue = s.type === 'building' ? parseFloat(s.weight) : C.recWeight(s.type, s.kw);
    return s;
  }

  // 값이 빠졌거나 잘못됐으면 null (그 자리는 '값을 넣어 주세요'로 보인다)
  function result(s) {
    if (s.hoursValue === null || s.cutValue === null) return null;
    var hours = s.hoursValue * (1 - s.cutValue / 100);
    if (s.mode === 'market') {
      if (s.smp === null || s.rec === null || s.smp < 0 || s.rec < 0) return null;
      return C.calcMarket({ kw: s.kw, hours: hours, smp: s.smp, rec: s.rec, weight: s.weightValue });
    }
    if (s.price === null || s.price < 0) return null;
    return C.calcSimple({ kw: s.kw, hours: hours, price: s.price });
  }

  function label(name) {
    var b = document.querySelector('input[name="' + name + '"]:checked + .cd-opt-main > b');
    return b ? b.textContent : '';
  }

  function summary(s, r) {
    var lines = ['[원솔라 예상 수익 계산 기준]'];
    lines.push('1. 하루 발전시간: ' + label('hours') + (s.hours === 'custom' ? ' ' + (s.hoursValue === null ? '(값 없음)' : s.hoursValue + '시간') : ''));
    lines.push('2. 전기 파는 값: ' + label('mode') + (s.mode === 'market'
      ? ' (SMP ' + (s.smp === null ? '?' : comma(s.smp)) + '원, REC ' + (s.rec === null ? '?' : comma(s.rec)) + '원)'
      : ' (1kWh에 ' + (s.price === null ? '?' : comma(s.price)) + '원)'));
    lines.push('3. 건물 지붕 가중치: ' + (s.mode === 'market' ? label('weight') : '해당 없음 (단가 한 칸 방식)'));
    lines.push('4. 초경량 모듈: ' + label('cut') + (s.cut === 'custom' ? ' ' + (s.cutValue === null ? '(값 없음)' : s.cutValue + '%') : ''));
    lines.push('참고: ' + s.kw.toLocaleString('ko-KR') + 'kW ' + (s.type === 'building' ? '건물 지붕' : '땅') + ' 기준 연평균 ' + (r ? won(r.avgRevenue) : '(계산 안 됨)'));
    var memo = $('cd-memo').value.trim();
    if (memo) lines.push('의견: ' + memo);
    return lines.join('\n');
  }

  function render() {
    var s = state();
    var r = result(s);
    $('cd-out-gen').textContent = r ? comma(r.avgGen) + 'kWh' : '값을 넣어 주세요';
    $('cd-out-rev').textContent = r ? won(r.avgRevenue) : '값을 넣어 주세요';
    $('cd-out-month').textContent = r ? won(r.avgMonthly) : '값을 넣어 주세요';
    $('cd-bar-kw').textContent = s.kw.toLocaleString('ko-KR') + 'kW · ' + (s.type === 'building' ? '건물 지붕' : '땅') + ' · 연평균';
    $('cd-bar-rev').textContent = r ? won(r.avgRevenue) : '값을 넣어 주세요';

    var basis = [];
    if (s.hoursValue !== null) basis.push('하루 ' + s.hoursValue + '시간 발전' + (s.cutValue ? ' (초경량 ' + s.cutValue + '% 낮춤)' : ''));
    if (s.mode === 'market') {
      basis.push('SMP ' + (s.smp === null ? '?' : comma(s.smp)) + '원', 'REC ' + (s.rec === null ? '?' : comma(s.rec)) + '원 × 가중치 ' + s.weightValue.toFixed(1), '20년 평균');
    } else {
      basis.push('1kWh에 ' + (s.price === null ? '?' : comma(s.price)) + '원');
    }
    $('cd-out-basis').textContent = '기준: ' + basis.join(' · ');

    // 선택지마다 "이걸 고르면 얼마"를 옆에 보여 준다.
    document.querySelectorAll('[data-val]').forEach(function (node) {
      var over = node.getAttribute('data-val').split(':');
      var rr = result(state(over));
      node.textContent = rr ? '연 ' + won(rr.avgRevenue) : '';
    });

    // 가중치는 SMP·REC 방식일 때만 쓴다. 땅은 표에서 자동으로 정해진다.
    $('cd-weight-pick').hidden = s.mode !== 'market';
    $('cd-weight-note').textContent = s.type === 'building' ? '' : '지금은 "땅"을 고르셔서 표의 값 ' + s.weightValue.toFixed(1) + '이 자동으로 들어갑니다 (100kW 미만 1.2, 100kW 이상 1.0). 위 선택은 건물 지붕일 때만 쓰입니다.';

    document.querySelectorAll('#cd-kw-chips button').forEach(function (b) { b.classList.toggle('is-on', Number(b.getAttribute('data-kw')) === s.kw); });
    $('cd-summary').textContent = summary(s, r);
    $('cd-copied').hidden = true;
  }

  function setKw(value, from) {
    kw = between(value, KW_MIN, KW_MAX);
    if (from !== 'text') $('cd-kw').value = String(kw);
    if (from !== 'range') $('cd-kw-range').value = String(between(kw, 3, 500));
    render();
  }

  $('cd-kw').addEventListener('input', function () { var v = num(this.value); if (v !== null && v > 0) setKw(v, 'text'); });
  $('cd-kw').addEventListener('blur', function () { this.value = String(kw); });
  $('cd-kw-range').addEventListener('input', function () { setKw(Number(this.value), 'range'); });
  $('cd-kw-chips').addEventListener('click', function (event) {
    var b = event.target.closest('button');
    if (b) setKw(Number(b.getAttribute('data-kw')));
  });

  // 직접 입력 칸을 누르거나 고치면 그 선택지가 골라지게 한다.
  [['cd-hours-custom', 'hours', 'custom'], ['cd-cut-custom', 'cut', 'custom'], ['cd-smp', 'mode', 'market'], ['cd-rec', 'mode', 'market'], ['cd-price', 'mode', 'simple']].forEach(function (pair) {
    var choose = function () { document.querySelector('input[name="' + pair[1] + '"][value="' + pair[2] + '"]').checked = true; render(); };
    $(pair[0]).addEventListener('focus', choose);
    $(pair[0]).addEventListener('input', choose);
  });
  // 숫자 칸은 누르면 안의 값이 통째로 골라져, 바로 새 값을 칠 수 있다.
  document.querySelectorAll('.cd-num').forEach(function (input) { input.addEventListener('focus', function () { input.select(); }); });
  document.addEventListener('change', function (event) { if (event.target.matches('input[type="radio"]')) render(); });
  $('cd-memo').addEventListener('input', render);

  $('cd-copy').addEventListener('click', function () {
    var text = $('cd-summary').textContent;
    var done = function () { $('cd-copied').hidden = false; };
    // 카카오톡 안 브라우저처럼 클립보드 기능이 막힌 곳은 글을 골라서 복사한다.
    var fallback = function () {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(area);
      if (ok) done();
      else { $('cd-copied').textContent = '복사가 막힌 브라우저입니다. 위 글을 길게 눌러 복사해 주세요.'; $('cd-copied').hidden = false; }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  });

  // 확인 페이지 안에서 열릴 때(?embed=1): 복사 안내와 단추를 감춘다. 고른 값은 바깥 페이지가 읽어 간다.
  if (/[?&]embed=1/.test(location.search)) document.body.classList.add('is-embed');

  render();
})();
