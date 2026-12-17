/* 견적·수익 계산 (docs/calc-formulas.md 6장 기준, 실제 설비 용량으로 계산)
   브라우저와 node 양쪽에서 쓴다. 검증: node scripts/verify_demo_calc.js */
(function (root) {
  var BASE = {
    moduleKw: 0.52,
    moduleArea: 1.185 * 2.246,
    // 대덕구 수평면 월평균 일사량 (kWh/㎡/일, 2010~2015 평균)
    sun: [2.51, 3.11, 4.22, 4.78, 5.86, 5.44, 4.37, 4.32, 4.24, 3.74, 2.36, 2.07],
    days: [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    perf: 0.9 * 0.95 * 0.99,
    degrade: 0.008,
    smp: 130,
    bid: 161.291,
    recWeight: 1.5,
    opexRate: 0.01,
    graceYears: 5,
    repayYears: 15,
    years: 20,
    vatRate: 0.1
  };

  function calcQuote(input) {
    var b = BASE;
    var kw = input.modules * b.moduleKw;
    var supply = Math.round(kw * input.unitPrice);
    var vat = Math.round(supply * b.vatRate);
    var monthly = b.sun.map(function (h, i) { return h * b.days[i] * kw * b.perf; });
    var gen1 = monthly.reduce(function (a, v) { return a + v; }, 0);
    var price = b.smp + (b.bid - b.smp) * b.recWeight;
    var loan = supply * input.loanRatio;
    var equity = supply - loan;
    var opex = supply * b.opexRate;
    var balance = loan;
    var cum = -equity;
    var payback = null;
    var rows = [];
    for (var y = 1; y <= b.years; y++) {
      var gen = gen1 * Math.pow(1 - b.degrade, y - 1);
      var revenue = gen * price;
      var pay;
      if (y <= b.graceYears) {
        pay = loan * input.rate;
      } else {
        // 갚기 전 잔액에 이자를 매긴다 (공단 계산기는 갚은 뒤 잔액 기준이라 이자가 작게 나온다)
        pay = loan / b.repayYears + balance * input.rate;
        balance -= loan / b.repayYears;
      }
      var net = revenue - pay - opex;
      cum += net;
      if (payback === null && cum >= 0) payback = y;
      rows.push({ year: y, gen: gen, revenue: revenue, pay: pay, opex: opex, net: net, cum: cum });
    }
    return {
      modules: input.modules,
      kw: kw,
      roofArea: input.modules * b.moduleArea,
      supply: supply,
      vat: vat,
      total: supply + vat,
      monthly: monthly,
      gen1: gen1,
      genPerKw: gen1 / kw,
      price: price,
      revenue1: rows[0].revenue,
      loan: loan,
      equity: equity,
      rows: rows,
      payback: payback,
      net20: cum
    };
  }

  var api = { BASE: BASE, calcQuote: calcQuote };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DemoCalc = api;
})(this);
