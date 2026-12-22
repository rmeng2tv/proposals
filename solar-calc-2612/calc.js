/* 예상 수익 계산 (시안용). 재경에너지 '경제성분석_현물시장.xlsx' 의 발전량·매출 수식을 그대로 옮겼다.
   옮긴 범위: 보기1 시트의 발전량(B열), SMP 매출(C열), REC 매출(D열), 총매출(F열), 평균(28행).
   옮기지 않은 범위: 대출, 운영비, 순현재가치, 회수 기간.
   브라우저와 node 양쪽에서 쓴다. 검증: node scripts/verify_calc_demo.js */
(function (root) {
  var BASE = {
    years: 20,
    degrade: 0.008,          // 보기1!S2 열화율
    avgToFirst: 1.078138,    // 보기1!B7. 20년 평균 발전량에 곱해 1년차 값을 만든다
    // REC_DB 시트: [설치 유형, 최소 kW, 최대 kW, 가중치]
    weights: [
      ['building', 0, 2999, 1.5], ['building', 3000, 999999, 1.0],
      ['land', 0, 99, 1.2], ['land', 100, 2999, 1.0], ['land', 3000, 999999, 0.8],
      ['forest', 0, 999999, 0.5],
      ['water', 0, 99, 1.6], ['water', 100, 2999, 1.4]
    ]
  };

  // 엑셀 표는 99 다음이 100 이라 99.5kW 같은 값이 빈다. 다음 구간의 최소 용량에 못 미치면 앞 구간으로 본다.
  function recWeight(type, kw) {
    var found = null;
    BASE.weights.forEach(function (w) { if (w[0] === type && kw >= w[1]) found = w[3]; });
    return found;
  }

  // 현물시장 방식 (엑셀). SMP: 원/kWh, REC: 원/REC(1REC = 1MWh)
  function calcMarket(input) {
    var avgGen = Math.floor(input.kw * input.hours * 365);   // 보기1!T2 = INT(용량 × 발전시간 × 365)
    var rows = [];
    var gen = avgGen * BASE.avgToFirst;
    var sum = { gen: 0, smp: 0, rec: 0, total: 0 };
    for (var y = 1; y <= BASE.years; y++) {
      if (y > 1) gen = gen * (1 - BASE.degrade);
      var smpRev = gen * input.smp;
      var recRev = gen * input.rec / 1000 * input.weight;
      if (y > 1) recRev = Math.floor(recRev);                // 엑셀은 2년차부터 INT() 로 버린다 (1년차는 버리지 않음)
      var total = smpRev + recRev;
      rows.push({ year: y, gen: gen, smp: smpRev, rec: recRev, total: total });
      sum.gen += gen; sum.smp += smpRev; sum.rec += recRev; sum.total += total;
    }
    return {
      avgGen: avgGen,
      rows: rows,
      sum: sum,
      avgRevenue: sum.total / BASE.years,                    // 보기1!I4 연평균 예상 매출액
      avgMonthly: sum.total / BASE.years / 12,
      pricePerKwh: input.smp + input.rec / 1000 * input.weight
    };
  }

  // 단가 한 칸 방식 (재경에너지 브로슈어 '용량에 따른 예상 판매금액' 표). 출력 저하를 반영하지 않는다.
  function calcSimple(input) {
    var gen = input.kw * input.hours * 365;
    var revenue = gen * input.price;
    return { avgGen: gen, avgRevenue: revenue, avgMonthly: revenue / 12, pricePerKwh: input.price };
  }

  var api = { BASE: BASE, recWeight: recWeight, calcMarket: calcMarket, calcSimple: calcSimple };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SolarCalc = api;
})(this);
