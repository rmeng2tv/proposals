/* 견적 발송 샘플: 가상 현장 한 곳의 값. 네 화면(모아 보기·견적서·제안서·진행 현황)이 모두 여기서 읽는다.
   "값을 한 번 넣으면 모든 서류가 같은 숫자를 쓴다"를 보여 주는 것이 목적이라, 화면에 숫자를 따로 적지 않는다.
   단가는 시안용 예시 값이다 (실제 단가표를 받으면 바꾼다). 수익 계산은 ../demo/calc.js (검증: scripts/verify_demo_calc.js) */
(function (root) {
  var SITE = {
    brand: '원솔라솔루션',
    brandEn: 'ONE SOLAR SOLUTION',
    phone: '000-0000-0000',
    bizNo: '000-00-00000',
    ceo: '대표자',
    addr: '대전광역시 (샘플 주소)',
    quoteNo: 'OS-2612-001',
    issued: '2026년 12월 17일',
    validDays: 14,
    customer: '햇살농장 태양광발전소',
    owner: '김○○ 대표님',
    siteAddr: '충청남도 서천군 ○○면 ○○리 ○○',
    roof: '축사 지붕 (샌드위치 패널)',
    roofArea: 620,
    module: { model: 'JY1-72H520PC', watt: 520, count: 192, kgPerM2: 2.9 },
    inverter: '100kW × 1대',
    staff: '박○○ 과장',
    // 고객용 견적서 8줄 = 기관용 비용산출내역서의 같은 줄 (cat: 산출내역서의 소분류)
    items: [
      { name: '초경량 태양광 모듈', spec: '520W · KS 인증', qty: 192, unit: '매', price: 300000, cat: '기자재비' },
      { name: '태양광 인버터', spec: '100kW', qty: 1, unit: '대', price: 11000000, cat: '기자재비' },
      { name: '접속함', spec: '인버터 일체형', qty: 0, unit: '식', price: 0, cat: '기자재비' },
      { name: '분전함', spec: '', qty: 1, unit: '식', price: 3000000, cat: '기자재비' },
      { name: '전기공사', spec: '배선 · 접지 · 계통 연계', qty: 1, unit: '식', price: 9000000, cat: '시공비' },
      { name: '무관통 접착 시공', spec: '구조물 · 지붕 보강 없음', qty: 1, unit: '식', price: 12900000, cat: '시공비' },
      { name: '감리배치비 및 구조검토비', spec: '', qty: 1, unit: '식', price: 1500000, cat: '간접비' },
      { name: '모니터링', spec: '발전량 원격 확인', qty: 1, unit: '식', price: 1000000, cat: '간접비' }
    ],
    // 진행 현황 (가상 기준일). state: done / now / next
    asOf: '2027년 2월 3일',
    steps: [
      { name: '계약', who: '원솔라', state: 'done', date: '2026. 12. 24' },
      { name: '발전사업허가', who: '서천군청', state: 'done', date: '2027. 1. 8', note: '허가증을 받았습니다' },
      { name: '사업자등록', who: '세무서', state: 'done', date: '2027. 1. 12', note: '발전소 사업자등록증이 나왔습니다' },
      { name: '개발행위허가', who: '서천군청', state: 'now', date: '1. 15 신청', note: '군청에서 검토 중입니다. 보통 15일 안팎 걸립니다' },
      { name: '한전 전력판매 신청 (PPA)', who: '한전', state: 'next', date: '2월 중', note: '개발행위허가가 나오면 바로 접수합니다', ask: '인감증명서 2통, 신분증 사본 1장을 준비해 주세요' },
      { name: '공사계획신고', who: '서천군청', state: 'next', date: '3월', note: '구조검토서와 감리 배치를 저희가 준비합니다' },
      { name: '시공', who: '원솔라', state: 'next', date: '약 2주', note: '접착 시공이라 지붕을 뚫지 않습니다' },
      { name: '사용전검사', who: '전기안전공사', state: 'next', date: '시공 뒤', note: '검사에 맞춰 일정을 미리 알려 드립니다' },
      { name: '한전 계약 · 상업운전', who: '한전', state: 'next', date: '예상 6~8월', note: '이날부터 전기를 팝니다. 한전 접속공사 일정에 따라 앞뒤로 움직입니다', ask: '사업자 통장과 공동인증서를 함께 만들러 은행에 갑니다' },
      { name: '사업개시신고 · 설비확인', who: '군청 · 에너지공단', state: 'next', date: '상업운전 뒤 1개월 안', note: '신재생에너지 공급인증서(REC)를 받기 시작합니다' }
    ]
  };

  function won(n) { return Math.round(n).toLocaleString('ko-KR') + '원'; }
  function man(n) { return (Math.round(n / 10000)).toLocaleString('ko-KR') + '만 원'; }

  // 금액을 한글로 (견적서의 "일금 ○○원정"). 사람이 따로 적지 않게 해서 숫자와 어긋날 수 없게 한다
  function hangulWon(n) {
    var d = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    var small = ['', '십', '백', '천'];
    var big = ['', '만', '억', '조'];
    var s = '', g = 0;
    n = Math.round(n);
    if (n === 0) return '영';
    while (n > 0) {
      var part = n % 10000, t = '';
      for (var i = 0; i < 4; i++) {
        var x = Math.floor(part / Math.pow(10, i)) % 10;
        if (x) t = d[x] + small[i] + t;
      }
      if (t) s = t + big[g] + s;
      n = Math.floor(n / 10000); g++;
    }
    return s;
  }

  function totals() {
    var supply = 0;
    SITE.items.forEach(function (it) { supply += it.qty * it.price; });
    var vat = Math.round(supply * 0.1);
    var m = SITE.module;
    var kw = m.count * m.watt / 1000;
    var r = root.DemoCalc ? root.DemoCalc.calcQuote({ modules: m.count, unitPrice: supply / kw, loanRatio: 0, rate: 0 }) : null;
    return { supply: supply, vat: vat, total: supply + vat, kw: kw, perKw: supply / kw, calc: r, weightKg: Math.round(m.count * 2.246 * 1.185 * m.kgPerM2) };
  }

  root.Sample = { SITE: SITE, won: won, man: man, hangulWon: hangulWon, totals: totals };
})(this);
