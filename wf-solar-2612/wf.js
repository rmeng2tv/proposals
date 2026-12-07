var ICON = {
  calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01M16 18h.01"/></svg>',
  form: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/></svg>',
  kakao: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.7 6.7l-.9 3.8c-.1.4.3.7.6.5l4.3-2.9c.4 0 .9.1 1.3.1 5.5 0 10-3.6 10-8.2S17.5 3 12 3z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
  insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01" stroke-linecap="round"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>'
};
// 상단 메뉴: [묶음 id, 이름, 하위 [페이지 id, 이름]]
var MENU = [
  ["about","회사소개",[["about","기업소개"],["greeting","CEO 인사말"],["patent","특허·기술"],["location","오시는 길"]]],
  ["tech","초경량 태양광",[["tech","초경량 모듈 소개"],["method","붙이는 시공 방법"],["warranty","인증·보증"]]],
  ["s1","발전사업 솔루션",[["s1","솔루션 소개"],["s1p","진행 절차"],["s1c","시공 사례"]]],
  ["s2","매장·주택 솔루션",[["s2","솔루션 소개"],["s2g","제품 안내"],["s2p","설치 절차"],["s2c","설치 사례"]]],
  ["s3","공공 솔루션",[["s3","솔루션 소개"],["s3p","도입 절차"],["s3c","설치 사례"]]],
  ["test","예상 수익 계산"],
  ["contact","고객지원",[["contact","상담 신청"],["faq","자주 묻는 질문"],["notice","공지사항"]]]
];
var NOTE = "서류 없이 1분 · 무료 검토 · 계약 의무 없음";
// 일타케어형 홈: 솔루션 카드와 솔루션별 전체 화면
var HOME = [
  { id:"s1", no:"01", en:"POWER BUSINESS", q:"비어 있는 공장·창고·축사에서 수익을 내고 싶으신가요?", name:"발전사업 솔루션", items:["지붕 부착형","카포트형","돔형"], head:"설치할 수 없던 건물이 수익을 내는 공간으로", bg:"발전소 드론 영상" },
  { id:"s2", no:"02", en:"STORE & HOME", q:"전기요금은 줄이고 그늘은 만들고 싶으신가요?", name:"매장·주택 솔루션", items:["어닝형","파라솔 벤치","카포트형","지붕 부착형"], head:"그늘은 만들고 전기요금은 줄입니다", bg:"매장 어닝 영상" },
  { id:"s3", no:"03", en:"PUBLIC", q:"시민이 이용하는 시설에 재생에너지를 더하고 싶으신가요?", name:"공공 솔루션", items:["파고라형","카포트형","어닝형","돔형"], head:"시민이 매일 이용하는 시설에 재생에너지를 더합니다", bg:"공원 파고라 영상" }
];
// 페이지: id → [묶음 id, 섹션들]. 섹션: [모양, 제목, 옵션]
function casePage(g, title) { return [g, [
  ["hero", title, {img:"대표 현장 사진"}],
  ["stats","숫자로 보는 시공 실적",{items:["시공 건수","누적 설치 용량","시공 지역"]}],
  ["gallery","현장별 시공 사례",{n:9,filter:["전체","지붕 부착형","카포트형","어닝형","돔형"],filter2:["지역","용량"]}],
  ["split","사례 상세 화면 구성",{img:"시공 전후 사진",items:["어떤 어려움이 있었나","어떻게 해결했나","설치 용량과 결과"]}],
  ["cta","비슷한 건물을 갖고 계신가요",{btn:"예상 수익 계산하기",note:NOTE}]
]]; }
var PAGES = {
home2: ["", [
  ["hero","건물에 부담 없이, 초경량으로 붙이는 태양광",{btn:["예상 수익 계산하기","상담 신청"],note:NOTE,img:"현장 영상"}],
  ["cards","어떤 공간에 설치하고 싶으신가요",{items:["공장·창고·축사","매장·주택","공공시설"],img:1}],
  ["quiz","우리 건물 예상 수익, 30초면 확인됩니다",{q:"질문 1 / 3 · 어떤 공간에 설치하시나요",opts:["공장·창고","축사","매장·카페·펜션","주택","공공시설","땅"]}],
  ["stats","초경량이라서 가능합니다",{items:["1㎡에 2.9kg","구멍을 뚫지 않습니다","철 구조물이 없습니다"]}],
  ["cards","이런 건물이라면 상담해 보세요",{items:["안전 진단에서 설치 불가 판정","보강 공사비가 부담","구멍 내기 어려운 공장","둥글거나 낡은 지붕"]}],
  ["steps","상담부터 발전 시작까지",{items:["상담·사전 검토","인허가·계약","시공·검사","발전 시작"]}],
  ["gallery","최근 시공 사례",{n:3,more:"시공 사례 전체 보기"}],
  ["check"]
]],
about: ["about", [
  ["hero","에너지의 새로운 가능성을 열다",{img:"회사·공장 사진"}],
  ["split","태양광을 설치하는 기업을 넘어, 공간의 가치를 바꾸는 기업",{img:"시공 팀 사진"}],
  ["stats","숫자로 보는 원솔라솔루션",{items:["시공 경력","누적 시공 건수","출원·보유 특허"]}],
  ["cards","사업 영역",{items:["태양광 설계·시공","전기공사","구조물 제작","연구개발"]}],
  ["cards","함께하는 회사",{items:["모듈 공급","구조물 제작","시공"]}],
  ["cta","궁금한 점은 편하게 문의해 주세요",{btn:"상담 신청"}]
]],
greeting: ["about", [
  ["hero","기술에 신뢰를 더하고, 에너지에 미래를 담겠습니다",{img:"대표 사진"}],
  ["split","안녕하십니까. 원솔라솔루션을 찾아 주셔서 감사합니다",{img:"대표 사진 · 서명"}]
]],
patent: ["about", [
  ["hero","직접 개발한 기술로 시공합니다",{img:"특허 프레임 사진"}],
  ["cards","보유 특허",{items:["특허 기술","디자인 등록","특허 프레임"],img:1}],
  ["split","특허 프레임의 구조와 특징",{img:"프레임 설계 그림"}],
  ["split","연구개발 과정과 앞으로의 계획",{img:"개발 과정 사진"}],
  ["cta","기술 자료가 필요하시면 요청해 주세요",{btn:"자료 요청"}]
]],
location: ["about", [
  ["hero","오시는 길",{img:"사옥 사진"}],
  ["split","본사",{img:"지도",items:["주소","전화","주차 안내"]}],
  ["split","제작 공장",{img:"지도",items:["주소","전화"]}]
]],
tech: ["tech", [
  ["hero","1㎡에 2.9kg, 붙이는 태양광 모듈",{btn:["예상 수익 계산하기"],img:"모듈 실물 사진"}],
  ["cards","기존 태양광은 무겁고, 뚫어야 하고, 보강비가 듭니다",{items:["1㎡에 약 40kg","건물에 구멍을 뚫는 고정 방식","구조 보강 공사비"]}],
  ["split","유리를 빼서 가볍게, 구멍 없이 붙여서 안전하게",{img:"모듈 단면 그림"}],
  ["cards","지붕만이 아닙니다. 붙일 수 있는 곳이면 설치합니다",{items:["건물 지붕","주차장 지붕","차양·어닝","쉼터·돔 구조물"],img:1}],
  ["vs","일반 모듈과 초경량 모듈, 무엇이 다를까요",{them:["일반 모듈","유리 + 철 구조물"],us:["초경량 모듈","원솔라솔루션"],rows:[["무게 (1㎡)","약 40kg","2.9kg"],["고정 방식","구멍을 뚫어 고정","구멍 없이 접착"],["철 구조물","필요","없음"],["구조 보강 공사"],["설치할 수 있는 곳"],["공사 기간"],["발전량"],["보증"]]}],
  ["split","이런 곳에 권합니다, 이런 곳에는 권하지 않습니다",{items:["권하는 곳","권하지 않는 곳"]}],
  ["cta","우리 건물에도 되는지 무료로 확인해 드립니다",{btn:"예상 수익 계산하기",note:NOTE}]
]],
method: ["tech", [
  ["hero","구멍을 뚫지 않고 4단계로 붙입니다",{img:"시공 장면 사진"}],
  ["steps","시공은 이렇게 진행됩니다",{items:["표면 청소","전용 접착제 도포","모듈 부착·압착","전선 연결"],img:1}],
  ["split","비가 새지 않는 이유",{img:"부착 단면 그림"}],
  ["split","바람과 불에도 안전한지 시험했습니다",{img:"시험 장면 사진"}],
  ["gallery","시공 현장 사진",{n:3}],
  ["cta","시공 방법이 궁금하시면 문의해 주세요",{btn:"상담 신청"}]
]],
warranty: ["tech", [
  ["hero","인증받은 제품, 책임지는 보증",{img:"인증서 사진"}],
  ["cards","국가 인증과 공인 시험 결과",{items:["KS 인증","국제 인증","내풍압 시험","화재 시험"],img:1}],
  ["table","보증 기간과 책임 주체",{cols:["보증 항목","기간","책임 주체"],rows:["제품","출력","접착","시공"]}],
  ["split","고장이 나면 이렇게 처리합니다",{items:["접수","점검","조치"]}],
  ["cta","인증서와 시험 성적서를 보내 드립니다",{btn:"자료 요청"}]
]],
s1: ["s1", [
  ["hero","설치할 수 없던 건물이 수익을 내는 공간으로",{btn:["예상 수익 계산하기","상담 신청"],note:NOTE,img:"발전소 드론 사진"}],
  ["cards","이런 건물이라면 상담해 보세요",{items:["안전 진단에서 설치 불가 판정","보강 공사비가 부담","구멍 내기 어려운 공장","둥글거나 낡은 지붕"],img:1}],
  ["vs","같은 건물, 기존 방식과 이렇게 다릅니다",{them:["기존 방식","보강 공사 후 일반 모듈 설치"],us:["원솔라솔루션","초경량 모듈을 붙이는 방식"],rows:[["설치 불가 판정 건물"],["구조 보강 공사비"],["지붕에 내는 구멍"],["건물에 실리는 무게"],["공사 기간"],["지붕 수리·철거"]]}],
  ["split","만든 전기를 팔아 매달 수익을 받습니다",{img:"수익 흐름 그림"}],
  ["table","100kW를 설치하면 수익은 이 정도입니다",{cols:["항목","금액","계산 기준"],rows:["공사비","연간 전기 판매액","투자금 회수 시점","20년 누적 수익"]}],
  ["table","전기를 파는 방식과 직접 쓰는 방식, 어느 쪽이 유리할까요",{cols:["비교 항목","전기를 파는 방식","직접 쓰는 방식"],rows:["맞는 사업장","얻는 이익","걸리는 기간","필요한 절차"]}],
  ["steps","상담부터 발전 시작까지",{items:["상담·사전 검토","인허가·계약","시공·검사","발전 시작"],more:"진행 절차 자세히 보기"}],
  ["gallery","최근 시공 사례",{n:3,more:"시공 사례 전체 보기"}],
  ["cta","우리 건물 예상 수익, 무료로 계산해 드립니다",{btn:"예상 수익 계산하기",note:NOTE}]
]],
s1p: ["s1", [
  ["hero","복잡한 인허가와 서류, 저희가 대신합니다",{img:"절차 한눈에 보기 그림"}],
  ["steps","상담부터 발전 시작까지 12단계",{detail:1,items:["사업 부지 선정","발전사업 허가","개발 인허가","사업자 등록","전력 수급 계약 신청","공사계획 신고","설치 공사","사용전 검사","판매 계약","상업운전 개시 신고","설치 확인","REC 발급"]}],
  ["cards","주소를 먼저 여쭙는 이유",{items:["근처 전선에 여유가 있어야 합니다","건축물대장상 적법한 건물이어야 합니다","소유자 확인이 필요합니다"]}],
  ["table","공사 대금은 이렇게 나눠 냅니다",{cols:["시점","비율","내용"],rows:["계약금","중도금","잔금"]}],
  ["faq","발전사업, 자주 묻는 질문",{items:["수익은 어떻게 생기나요","허가부터 발전까지 얼마나 걸리나요","대출을 받을 수 있나요","비가 새지 않나요","나중에 지붕을 고치면 어떻게 하나요","지붕 임대 방식과 무엇이 다른가요"]}],
  ["cta","우리 건물은 어디부터 시작하면 되는지 알려 드립니다",{btn:"상담 신청"}]
]],
s1c: casePage("s1","직접 시공한 발전소입니다"),
s2: ["s2", [
  ["hero","그늘은 만들고 전기요금은 줄입니다",{btn:["절감액 계산하기","상담 신청"],note:NOTE,img:"매장 어닝 사진"}],
  ["cards","이런 고민, 이렇게 해결합니다",{items:["마당이 좁아 설치할 곳이 없다","주차장에 지붕이 필요하다","테라스에 그늘이 없다"]}],
  ["vs","그늘만 만드는 차양, 전기도 만드는 차양",{them:["일반 어닝·파라솔·카포트","그늘만 만듭니다"],us:["원솔라솔루션","그늘과 전기를 함께"],rows:[["그늘·비 가림"],["전기 생산"],["전기요금"],["설치 공사"],["들인 비용 회수"],["사후 관리"]]}],
  ["chips","업종별 설치 예시",{items:["카페","편의점","캠핑장","펜션","주택","농막"],panel:1}],
  ["split","쓰는 전기를 직접 만들어 요금을 줄입니다",{img:"전기요금 전후 그림"}],
  ["split","전기가 들어오지 않는 곳도 상담해 드립니다",{img:"독립형 설치 사진"}],
  ["gallery","최근 설치 사례",{n:3,more:"설치 사례 전체 보기"}],
  ["cta","우리 가게 전기요금, 얼마나 줄어드는지 확인해 보세요",{btn:"절감액 계산하기",note:NOTE}]
]],
s2g: ["s2", [
  ["hero","공간에 맞춰 고르는 네 가지 제품",{img:"제품 모음 사진"}],
  ["cards","제품 안내",{items:["어닝형","파라솔 벤치","카포트형","지붕 부착형"],img:1}],
  ["table","제품별 크기와 예상 절감액",{cols:["제품","설치 크기","발전 용량","월 예상 절감액","가격대"],rows:["어닝형","파라솔 벤치","카포트형","지붕 부착형"]}],
  ["split","온라인 스토어에서도 만나 보실 수 있습니다",{btn:"스토어 바로가기",img:"스토어 화면"}],
  ["cta","어떤 제품이 맞는지 골라 드립니다",{btn:"상담 신청"}]
]],
s2p: ["s2", [
  ["hero","상담부터 설치까지 간단합니다",{img:"설치 장면 사진"}],
  ["steps","설치는 이렇게 진행됩니다",{items:["상담","현장 확인","설치","한전 점검","사용 시작"],cols:5}],
  ["cards","설치 전에 확인하실 것",{items:["전기 계약이 본인 명의인지","건축물대장상 적법한 건물인지","설치할 자리의 크기"]}],
  ["faq","매장·주택 설치, 자주 묻는 질문",{items:["전기요금이 얼마나 줄어드나요","설치하는 데 며칠 걸리나요","이사하면 옮길 수 있나요","태풍에도 괜찮은가요"]}],
  ["cta","설치할 수 있는 곳인지 먼저 확인해 드립니다",{btn:"상담 신청"}]
]],
s2c: casePage("s2","매장과 주택에 설치한 사례입니다"),
s3: ["s3", [
  ["hero","시민이 매일 이용하는 시설에 재생에너지를 더합니다",{btn:["기관 전용 상담"],img:"공원 파고라 이미지"}],
  ["cards","적용할 수 있는 시설",{items:["공원 쉼터","버스 정류장","공영주차장","산책로·체육시설"],img:1}],
  ["cards","시설물 형태",{items:["파고라형","카포트형","어닝형","돔형"],img:1}],
  ["vs","기존 태양광 시설물과 이렇게 다릅니다",{them:["기존 태양광 시설물","일반 모듈 + 철 구조물"],us:["원솔라솔루션","초경량 모듈 부착형"],rows:[["기초·구조 공사"],["기존 시설물 활용"],["곡면·디자인 자유도"],["공사 중 시설 이용"],["시설물 무게·안전"],["유지 관리"]]}],
  ["stats","도입하면 달라지는 것",{items:["그늘과 발전을 한 번에","시민 편의 향상","탄소중립 실적 확보"]}],
  ["gallery","설치 사례와 예상 이미지",{n:3,more:"설치 사례 전체 보기"}],
  ["cta","기관 담당자 전용 상담 창구입니다",{btn:"기관 전용 상담"}]
]],
s3p: ["s3", [
  ["hero","계약에 필요한 자료를 준비해 두었습니다",{img:"제안서 표지"}],
  ["steps","도입은 이렇게 진행됩니다",{items:["사전 상담","현장 검토·제안서","조달·계약","제작·시공","준공·유지관리"],cols:5}],
  ["table","계약 관련 서류",{cols:["서류","발급 상태","내려받기"],rows:["조달 등록","직접생산증명","제품 인증서","시험 성적서"]}],
  ["split","기관 담당자용 제안서를 내려받으실 수 있습니다",{btn:"제안서 내려받기 (PDF)",img:"제안서 미리보기"}],
  ["cta","사업 계획 단계부터 함께 검토해 드립니다",{btn:"기관 전용 상담"}]
]],
s3c: casePage("s3","공공시설 설치 사례입니다"),
test: ["test", [
  ["hero","우리 건물에 설치하면 수익이 얼마나 될까요",{note:"질문 3개 · 30초 · 무료",img:"결과 화면 예시"}],
  ["quiz","어떤 공간에 설치하시나요",{q:"질문 1 / 3",opts:["공장·창고","축사","매장·카페·펜션","주택","공공시설","땅"]}],
  ["quiz","지금 건물 상태는 어떤가요",{q:"질문 2 / 3",opts:["다른 업체에서 안 된다고 했습니다","보강 공사비가 많이 나왔습니다","지은 지 20년이 넘었습니다","잘 모르겠습니다"]}],
  ["form","면적이나 한 달 전기요금을 알려 주세요",{fields:["설치할 곳 면적 (㎡ 또는 평)","한 달 전기요금"],btn:"결과 보기",skip:"잘 모르시면 건너뛰셔도 됩니다"}],
  ["stats","예상 결과입니다",{items:["맞는 방식","예상 설치 용량","연간 예상 금액"],more:"계산 기준 보기"}],
  ["split","조건을 바꿔 가며 직접 계산해 보세요",{img:"용량 조절 막대 + 그래프"}],
  ["cta","주소를 남기시면 정밀 검토 결과를 보내 드립니다",{inputs:["설치할 곳 주소","연락처"],btn:"정밀 검토 신청",note:"위성지도, 건축물대장, 한전 선로 여유를 확인해 연락드립니다"}]
]],
contact: ["contact", [
  ["hero","무엇을 도와드릴까요",{img:"상담 장면 사진"}],
  ["chips","문의 유형을 골라 주세요",{items:["일반 상담 (발전사업·매장·주택)","공공·기관","시공업체 협약"]}],
  ["form","상담 신청서",{fields:["이름","연락처","설치할 곳 주소 (필수)|wide","공간 유형","면적 또는 전기요금","문의 내용|wide tall","현장 사진 첨부 (선택)","다른 곳에서 받은 견적서 첨부 (선택)","개인정보 수집·이용 동의|wide"],btn:"상담 신청하기"}],
  ["steps","신청하시면 이렇게 진행됩니다",{items:["접수 확인 전화","주소·선로 사전 검토","현장 방문","견적 안내"]}],
  ["cards","전화와 카카오톡으로도 상담하실 수 있습니다",{items:["대표전화","카카오톡 채널","상담 가능 시간"]}]
]],
faq: ["contact", [
  ["hero","자주 묻는 질문",{img:"상담 장면 사진"}],
  ["chips","분야별로 보기",{items:["전체","초경량 모듈","발전사업","매장·주택","비용·대출","시공·고장"]}],
  ["faq","질문을 누르면 답이 펼쳐집니다",{items:["수익은 어떻게 생기나요","공사는 얼마나 걸리나요","비가 새지 않나요","발전량이 일반 모듈보다 적은가요","고장 나면 누가 고치나요","대출을 받을 수 있나요","지붕 임대 방식과 무엇이 다른가요","나중에 떼어낼 수 있나요"]}],
  ["cta","찾으시는 답이 없으면 직접 물어봐 주세요",{btn:"상담 신청"}]
]],
notice: ["contact", [
  ["hero","공지사항",{img:"소식 사진"}],
  ["table","새 소식",{cols:["제목","구분","등록일"],rows:["엑스포 참가 안내","시공 소식","인증 취득 소식","제도 변경 안내","휴무 안내"]}]
]]
};

document.getElementById("f-lbl").insertAdjacentHTML("afterbegin", ICON.phone);
["blog","youtube","insta","kakao"].forEach(function (k) { document.getElementById("f-sns").insertAdjacentHTML("beforeend", "<i>" + ICON[k] + "</i>"); });

function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
function lines(p, n) { var w = ["w90","w70","w50"]; for (var i = 0; i < n; i++) p.appendChild(h("div", "ln " + w[i % 3])); }
function grid(n, c) { return h("div", "grid g" + n + (c ? " c" : "")); }
function two(i) { return (i < 9 ? "0" : "") + (i + 1); }

var SHAPES = {
  cards: function (b, o) { var g = grid(o.items.length > 4 ? 3 : o.items.length, 1); o.items.forEach(function (t) { var c = h("div"); if (o.img) c.appendChild(h("div", "img", "사진")); c.appendChild(h("div", "lbl", t)); lines(c, 2); g.appendChild(c); }); b.appendChild(g); },
  stats: function (b, o) { var g = grid(o.items.length, 1); o.items.forEach(function (t) { var c = h("div", "stat"); c.appendChild(h("b", "", t)); lines(c, 2); g.appendChild(c); }); b.appendChild(g); },
  steps: function (b, o) { var g = grid(o.cols || 4); o.items.forEach(function (t, i) { var c = h("div", "step"); c.appendChild(h("i", "", two(i))); c.appendChild(h("div", "lbl", t));
      if (o.detail) { var dl = h("dl"); ["담당 기관","걸리는 기간","저희가 하는 일","고객이 할 일"].forEach(function (k) { dl.appendChild(h("dt", "", k)); dl.appendChild(h("dd")); }); c.appendChild(dl); }
      else { if (o.img) { var im = h("div", "img", "사진"); im.style.cssText = "min-height:120px;margin-top:10px"; c.appendChild(im); } lines(c, 2); }
      g.appendChild(c); }); b.appendChild(g); },
  table: function (b, o) { var t = h("table"), tr = h("tr"); o.cols.forEach(function (c) { tr.appendChild(h("th", "", c)); }); t.appendChild(tr);
    o.rows.forEach(function (r) { var row = h("tr"); row.appendChild(h("td", "", r)); for (var i = 1; i < o.cols.length; i++) { var td = h("td"); td.appendChild(h("div", "ln w70")); row.appendChild(td); } t.appendChild(row); }); b.appendChild(t); },
  split: function (b, o) { var s = h("div", "split"), l = h("div");
    if (o.items) o.items.forEach(function (t) { l.appendChild(h("div", "lbl", t)); lines(l, 2); }); else lines(l, 5);
    if (o.btn) { var bt = h("span", "btn ghost", o.btn); bt.style.marginTop = "24px"; l.appendChild(bt); }
    s.appendChild(l); if (o.img) { var im = h("div", "img", o.img); im.style.minHeight = "250px"; s.appendChild(im); } else { var r = h("div"); lines(r, 5); s.appendChild(r); } b.appendChild(s); },
  gallery: function (b, o) {
    if (o.filter) { var c = h("div", "chips"); o.filter.forEach(function (t, i) { c.appendChild(h("span", "chip" + (i ? "" : " on"), t)); }); b.appendChild(c); }
    if (o.filter2) { var c2 = h("div", "chips"); o.filter2.forEach(function (t) { c2.appendChild(h("span", "chip", t + " ▾")); }); b.appendChild(c2); }
    var g = grid(3); for (var i = 0; i < o.n; i++) { var k = h("div"); k.appendChild(h("div", "img", "현장 사진")); k.appendChild(h("div", "lbl", "지역 · 건물 · 용량")); lines(k, 1); g.appendChild(k); } b.appendChild(g); },
  vs: function (b, o) { var t = h("table", "vs"), tr = h("tr"); tr.appendChild(h("th", "", "비교 항목"));
    [[o.them, ""], [o.us, "us"]].forEach(function (c) { var th = h("th", c[1], c[0][0]); th.appendChild(h("small", "", c[0][1])); tr.appendChild(th); }); t.appendChild(tr);
    o.rows.forEach(function (r) { var row = h("tr"); row.appendChild(h("td", "", r[0])); [r[1], r[2]].forEach(function (v, k) { var td = h("td", k ? "us" : "", v || ""); if (!v) td.appendChild(h("div", "ln w70")); row.appendChild(td); }); t.appendChild(row); });
    b.appendChild(t); b.appendChild(h("p", "small vs-note", o.note || "비교 기준과 출처를 표 아래에 적습니다")); },
  faq: function (b, o) { var f = h("div", "faq"); o.items.forEach(function (t) { var d = h("div", "", t); d.appendChild(h("span", "", "+")); f.appendChild(d); }); b.appendChild(f); },
  form: function (b, o) { var f = h("div", "form"); o.fields.forEach(function (t) { var p = t.split("|"), d = h("div", "fld " + (p[1] || "")); d.appendChild(h("label", "", p[0])); d.appendChild(h("div", "inp")); f.appendChild(d); });
    f.appendChild(h("span", "btn big", o.btn)); b.appendChild(f); if (o.skip) b.appendChild(h("p", "more", o.skip)); },
  quiz: function (b, o) { b.insertBefore(h("p", "quiz-q", o.q), b.querySelector("h2")); var g = h("div", "opts"); o.opts.forEach(function (t) { g.appendChild(h("div", "opt", t)); }); b.appendChild(g); },
  chips: function (b, o) { var c = h("div", "chips"); o.items.forEach(function (t, i) { c.appendChild(h("span", "chip" + (i ? "" : " on"), t)); }); b.appendChild(c);
    if (o.panel) { var s = h("div", "split"), l = h("div"); lines(l, 4); s.appendChild(l); s.appendChild(h("div", "img", "업종별 설치 이미지")); b.appendChild(s); } }
};

function group(id) { for (var i = 0; i < MENU.length; i++) if (MENU[i][0] === id) return MENU[i]; return null; }

function ctaSec(i, title, o) {
  var sec = h("section", "sec cta"), b = h("div", "in"); b.appendChild(h("span", "no", two(i)));
  var t = h("div"); t.appendChild(h("h2", "", title)); if (o.note) t.appendChild(h("p", "small", o.note)); b.appendChild(t);
  var r = h("div", "row"); (o.inputs || []).forEach(function (x) { r.appendChild(h("div", "inp", x)); }); r.appendChild(h("span", "btn big", o.btn)); b.appendChild(r);
  sec.appendChild(b); return sec;
}

// 홈 맨 아래: 왜 주소가 필요한지 먼저 설명하고 나서 주소를 받는다
var CHECK = {
  title: "태양광은 설치 전에 꼭 확인할 것이 있습니다",
  lead: "태양광은 원한다고 어디에나 바로 설치할 수 있는 것이 아닙니다. 같은 크기의 건물이라도 지역과 조건에 따라 설치할 수 있는 용량과 수익이 크게 달라집니다. 그래서 상담에 앞서 아래 세 가지를 먼저 확인해 드립니다.",
  why: [
    ["한전 전선에 자리가 있는지", "만든 전기는 한전 전선(선로)을 타고 나갑니다. 지역마다 받을 수 있는 양이 정해져 있어, 자리가 없으면 전기를 팔 수 없거나 오래 기다려야 합니다."],
    ["건물과 공간이 맞는지", "면적, 방향, 그늘, 건물 용도에 따라 설치할 수 있는 용량이 달라집니다. 위성지도와 건축물대장으로 먼저 살펴봅니다."],
    ["비용과 수익이 얼마나 될지", "위 두 가지가 정해져야 공사비와 예상 수익을 제대로 계산할 수 있습니다. 어림값이 아니라 우리 건물 기준으로 안내해 드립니다."]
  ],
  butTitle: "이미 다른 곳에서 견적을 받으셨어도, 한 번 더 비교해 보세요",
  butLead: "초경량 모듈은 철 구조물과 구조 보강 공사가 필요 없어, 같은 건물이라도 초기 비용과 예상 수익이 달라집니다. 받으신 견적을 보여 주시면 같은 기준으로 나란히 비교해 더 나은 조건을 제안해 드리겠습니다.",
  proof: [["철 구조물·보강 공사 없음", "초기 비용이 달라지는 이유"], ["1㎡에 2.9kg", "유리를 뺀 초경량 모듈"], ["구멍 없이 붙이는 시공", "특허 출원 기술 ○건"]],
  ask: "이 세 가지는 주소가 있어야 확인할 수 있습니다. 주소와 연락처만 남겨 주세요.",
  inputs: ["설치할 곳 주소", "연락처"], btn: "무료 사전 확인 신청",
  note: "확인 비용 없음 · 계약 의무 없음 · 설치가 어려운 곳이면 그대로 말씀드립니다"
};
function checkSec(i) {
  var sec = h("section", "sec check"), b = h("div", "in"); b.appendChild(h("span", "no", two(i)));
  b.appendChild(h("h2", "", CHECK.title)); b.appendChild(h("p", "lead2", CHECK.lead));
  var g = grid(3); CHECK.why.forEach(function (w, k) { var c = h("div", "why"); c.appendChild(h("i", "", "확인 " + (k + 1))); c.appendChild(h("div", "lbl", w[0])); c.appendChild(h("p", "", w[1])); g.appendChild(c); }); b.appendChild(g);
  var bx = h("div", "but"); bx.appendChild(h("div", "lbl", CHECK.butTitle)); bx.appendChild(h("p", "", CHECK.butLead));
  var pg = h("div", "proof"); CHECK.proof.forEach(function (x) { var d = h("div"); d.appendChild(h("b", "", x[0])); d.appendChild(h("span", "", x[1])); pg.appendChild(d); }); bx.appendChild(pg); b.appendChild(bx);
  b.appendChild(h("p", "ask", CHECK.ask));
  var r = h("div", "row"); CHECK.inputs.forEach(function (x) { r.appendChild(h("div", "inp", x)); }); r.appendChild(h("span", "btn big", CHECK.btn)); b.appendChild(r);
  b.appendChild(h("p", "small", CHECK.note)); sec.appendChild(b); return sec;
}

function renderHome(page) {
  var dots = document.getElementById("dots"); dots.textContent = "";
  function fp(i, id, bg) { var s = h("section", "fp"); s.id = id; var b = h("div", "in"); b.appendChild(h("span", "no", two(i))); b.appendChild(h("span", "bgtag", "배경: " + bg)); s.appendChild(b); page.appendChild(s); return b; }
  function dot(label, id) { var d = h("span", "", label); d.onclick = function () { document.getElementById(id).scrollIntoView({behavior:"smooth"}); }; dots.appendChild(d); }
  var b = fp(0, "fp-home", "발전소 드론 영상 (카드에 마우스를 올리면 그 솔루션 영상으로 바뀜)");
  b.appendChild(h("p", "en", "BEYOND THE LIMITS OF ENERGY"));
  b.appendChild(h("h1", "", "건물에 부담 없이, 초경량으로 붙이는 태양광"));
  b.appendChild(h("div", "rule"));
  b.appendChild(h("p", "lead", "어떤 공간에 태양광을 설치하고 싶으신가요?"));
  b.appendChild(h("p", "subtx", "무겁다고, 낡았다고 포기했던 공간도 다시 살펴봅니다"));
  var sv = h("div", "svc");
  HOME.forEach(function (s) {
    var c = h("div", "svc-card"); c.dataset.go = s.id;
    var r = h("div", "row1"); r.appendChild(h("span", "", s.no + "  " + s.en)); r.appendChild(h("span", "", "→")); c.appendChild(r);
    c.appendChild(h("p", "q", s.q)); c.appendChild(h("strong", "", s.name));
    var ul = h("ul"); s.items.forEach(function (t) { var li = h("li"); li.appendChild(h("i")); li.appendChild(h("span", "", t)); ul.appendChild(li); }); c.appendChild(ul);
    sv.appendChild(c);
  });
  b.appendChild(sv); b.parentNode.appendChild(h("span", "next", "아래로 ↓")); dot("원솔라솔루션", "fp-home");
  HOME.forEach(function (s, i) {
    var x = fp(i + 1, "fp-" + s.id, s.bg);
    x.appendChild(h("p", "en", s.no + "  " + s.en)); x.appendChild(h("div", "rule"));
    x.appendChild(h("h2", "", s.name)); var hd = h("p", "lead", s.head); hd.style.marginTop = "14px"; x.appendChild(hd);
    x.appendChild(h("div", "ph")); x.appendChild(h("div", "ph")).style.width = "320px";
    var d = h("span", "detail", "자세히 보기 +"); d.dataset.go = s.id; x.appendChild(d);
    var a = h("div", "acts"), a1 = h("span", "", "예상 수익 계산하기 →"), a2 = h("span", "", "상담 신청하기 →"); a1.dataset.go = "test"; a2.dataset.go = "contact"; a.appendChild(a1); a.appendChild(a2); x.appendChild(a);
    dot(s.name, "fp-" + s.id);
  });
  var q = h("section", "sec"); q.id = "fp-calc"; var qb = h("div", "in"); qb.appendChild(h("span", "no", "05"));
  qb.appendChild(h("h2", "", "설치 용량을 움직여 예상 수익을 바로 확인해 보세요")); qb.appendChild(h("div", "ln head-ln"));
  SHAPES.split(qb, {items:["설치 용량 (막대 조절)","전력 판매 단가","계산 기준과 유의 사항"],img:"월·연 예상 판매액 그래프"});
  q.appendChild(qb); page.appendChild(q); dot("예상 수익 계산", "fp-calc");
  var ck = checkSec(5); ck.id = "fp-check"; page.appendChild(ck); dot("설치 가능 여부 확인", "fp-check");
}

function render(id) {
  if (id !== "home" && !PAGES[id]) id = "home";
  var page = document.getElementById("page"); page.textContent = "";
  document.getElementById("dots").style.display = id === "home" ? "" : "none";
  var on = "";
  if (id === "home") renderHome(page);
  else {
    on = PAGES[id][0]; var g = group(on);
    PAGES[id][1].forEach(function (s, i) {
      var o = s[2] || {};
      if (s[0] === "cta") { page.appendChild(ctaSec(i, s[1], o)); return; }
      if (s[0] === "check") { page.appendChild(checkSec(i)); return; }
      var sec = h("section", "sec"), b = h("div", "in"); b.appendChild(h("span", "no", two(i)));
      if (s[0] === "hero") {
        sec.className = "sec hero"; var l = h("div", "txt");
        if (g) { var nm = ""; (g[2] || []).forEach(function (c) { if (c[0] === id) nm = c[1]; }); l.appendChild(h("p", "crumb", "홈 › " + g[1] + (nm ? " › " + nm : ""))); }
        l.appendChild(h("h1", "", s[1])); var hl = h("div"); hl.style.marginTop = "18px"; lines(hl, 2); l.appendChild(hl);
        if (o.btn) { var bs = h("div", "btns"); o.btn.forEach(function (t, k) { bs.appendChild(h("span", "btn big" + (k ? " ghost" : ""), t)); }); l.appendChild(bs); }
        if (o.note) l.appendChild(h("p", "small note", o.note));
        b.appendChild(l); b.appendChild(h("span", "bgtag", "배경 사진: " + (o.img || "사진"))); sec.appendChild(b); page.appendChild(sec);
        if (g && g[2]) { var tb = h("div", "tabs"), ti = h("div", "in"); g[2].forEach(function (c) { var t = h("span", c[0] === id ? "on" : "", c[1]); t.dataset.go = c[0]; ti.appendChild(t); }); tb.appendChild(ti); page.appendChild(tb); }
        return;
      }
      b.appendChild(h("h2", "", s[1])); b.appendChild(h("div", "ln head-ln"));
      SHAPES[s[0]](b, o);
      if (o.more) b.appendChild(h("p", "more", o.more + " →"));
      sec.appendChild(b); page.appendChild(sec);
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".gnb .m"), function (m) { m.classList.toggle("on", m.dataset.id === on); });
  document.title = "원솔라솔루션(가칭) 홈페이지 구성 시안"; window.scrollTo(0, 0);
}

var gnb = document.getElementById("gnb");
MENU.forEach(function (m) {
  var e = h("div", "m", m[1]); e.dataset.id = m[0]; e.dataset.go = m[0];
  if (m[2]) { var sub = h("div", "sub"); m[2].forEach(function (x) { var d = h("div", "", x[1]); d.dataset.go = x[0]; sub.appendChild(d); }); e.appendChild(sub); }
  gnb.appendChild(e);
});
document.getElementById("tel").innerHTML = ICON.phone + "<span>0000-0000</span>";
[["main","calc","예상 수익 계산","test"],["","form","상담 신청","contact"],["kakao","kakao","카카오톡 상담",""],["","phone","전화 상담 0000-0000",""],["top-btn","up","맨 위로","top"]].forEach(function (q) {
  var s = h("span", q[0]); s.innerHTML = ICON[q[1]] + (q[0] === "top-btn" ? "TOP" : "") + "<em>" + q[2] + "</em>";
  if (q[3] === "top") s.onclick = function () { window.scrollTo({top:0,behavior:"smooth"}); }; else if (q[3]) s.dataset.go = q[3];
  document.getElementById("quick").appendChild(s);
});
document.addEventListener("click", function (ev) { var t = ev.target.closest("[data-go]"); if (t) { ev.stopPropagation(); if (location.hash.slice(1) === t.dataset.go) render(t.dataset.go); else location.hash = t.dataset.go; } });
window.addEventListener("hashchange", function () { render(location.hash.slice(1)); });
render(location.hash.slice(1) || "home");
