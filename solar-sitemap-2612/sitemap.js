// 상태: '' 이미 만든 화면 / new 새로 만들 화면 / wait 준비 중으로 소개
var TAG={'':'',new:'새 화면',wait:'준비 중'};
var ABOUT=[['회사소개','','원솔라가 어떤 회사인지 소개합니다.'],['CEO 인사말','','대표 인사말입니다.'],['특허·기술','','특허와 디자인 출원 내용을 소개합니다.'],['오시는 길','','주소와 지도를 안내합니다.']];
var HELP=[['자주 묻는 질문','','비용, 절차, 설치 조건에 대한 답을 모았습니다.'],['공지사항','','회사 소식과 안내를 올립니다.'],['진행 현황 조회','','계약한 고객이 공사 진행 단계를 확인합니다.'],['상담 신청','','주소와 연락처를 남기는 화면입니다.']];
var CASES=[['시공 사례','','지역과 용량, 사진으로 시공 현장을 보여 줍니다.']];
var LIGHT=[['초경량 태양광','','1㎡에 약 3kg인 모듈의 특징과 일반 모듈과의 차이를 설명합니다.'],['시공 방법','','지붕에 붙이는 시공 순서와 자재를 설명합니다.'],['인증·보증','','모듈 인증과 보증 조건을 안내합니다.']];
var ROOF=['공장·창고·축사 지붕','','지붕에서 만든 전기를 팔아 수익을 내는 발전사업입니다. 진행 절차와 예상 수익 계산이 이어집니다.'];
var STORE=['매장·주택','','어닝, 파라솔 벤치, 카포트로 그늘을 만들고 전기요금을 줄입니다.'];
var PUB=['공공시설','','파고라, 카포트 등 시민이 쓰는 시설에 설치합니다. 도입 절차가 이어집니다.'];
var S={
1:{title:'지금 만들어진 구성',lead:'제품과 고객별 메뉴가 나란히 있는 구성입니다. 모든 화면이 이미 만들어져 있습니다.',
 menu:[['회사소개',ABOUT],['초경량 태양광',LIGHT],['발전사업',[['솔루션 소개','','지붕에서 만든 전기를 팔아 수익을 내는 사업을 소개합니다.'],['진행 절차','','허가부터 발전 시작까지 12단계를 설명합니다.'],['예상 수익 계산','','용량을 넣으면 한 해 발전량과 판매 금액을 어림합니다.']]],['매장·주택',[['솔루션 소개','',STORE[2]],['제품·설치 안내','','제품 형태와 설치 순서를 안내합니다.']]],['공공',[['솔루션 소개','',PUB[2]],['도입 절차','','공공기관이 도입하는 순서를 안내합니다.']]],['시공 사례',CASES],['고객지원',HELP]],
 cta:'상단의 "상담 신청" 버튼으로 신청합니다.',
 home:[
 ['hero',{t:'건물에 부담 없이,<br>초경량으로 붙이는 태양광',s:'어떤 공간에 태양광을 설치하고 싶으신가요?',c:['발전사업 솔루션','매장·주택 솔루션','공공 솔루션']},'첫 화면','전체 화면 사진 위에 한 문장과 솔루션 카드 3개가 있습니다.'],
 ['wide',{t:'발전사업 솔루션',s:'설치할 수 없던 건물이 수익을 내는 공간으로',b:'자세히 보기'},'솔루션 소개','발전사업, 매장·주택, 공공을 화면 하나씩 차례로 보여 줍니다. 그림은 첫 번째 화면입니다.'],
 ['cards',{t:'최근 시공 사례',c:['현장 이름 · 용량','현장 이름 · 용량','현장 이름 · 용량'],b:'시공 사례 전체 보기'},'시공 사례','최근 현장 3곳을 사진으로 보여 줍니다.'],
 ['steps',{t:'태양광은 설치 전에 꼭 확인할 것이 있습니다',c:['한전 전선에 자리가 있는지','건물과 공간이 맞는지','비용과 수익이 얼마나 될지'],b:'무료 사전 확인 신청'},'설치 전 확인','주소가 필요한 이유 3가지를 설명하고 상담 신청으로 보냅니다.'],
 ['foot',{c:['대표번호','상담 신청','진행 현황 조회']},'하단','대표번호와 바로 가기, 회사 정보가 있습니다.']],
 good:['바로 열 수 있습니다','초경량 태양광이 큰 메뉴로 잘 보입니다'],care:['제품, 수익, 고객 메뉴가 섞여 있어 어디를 눌러야 할지 고민할 수 있습니다','예상 수익 계산이 하위 메뉴에 있어 눈에 덜 띕니다'],
 cmp:['메뉴 3개에 나누어 소개','설치 공간 고르기','메뉴를 읽은 뒤 상담 신청','빠르게 열고 다듬어 갈 때']},
2:{title:'사업소개로 묶은 구성',lead:'하는 일을 "사업소개" 한 메뉴에 모두 모았습니다. 메뉴 이름은 태양광 업계에서 흔히 쓰는 말로 맞추고, 앞으로 준비할 사업도 함께 보여 줍니다.',wide:1,
 menu:[['회사소개',[['회사소개','','회사 소개와 대표 인사말입니다.'],['인증현황','','모듈 인증서와 특허·디자인 출원 내용을 모아 보여 줍니다.'],['자료 다운로드','new','회사소개서와 제품 자료를 내려받습니다.'],['오시는길','','주소와 지도를 안내합니다.']]],
 ['사업소개',[['발전사업','','지붕에서 만든 전기를 팔아 수익을 내는 사업입니다. 진행 절차와 예상 수익 계산이 이어집니다.'],['산업단지 태양광','new','공장과 창고 지붕에 설치합니다. 전기를 팔거나 직접 쓰는 방법을 함께 안내합니다.'],['자가소비','new','만든 전기를 직접 써서 공장과 건물의 전기요금을 줄입니다.'],['토지태양광','new','비어 있는 땅에 발전소를 짓는 사업입니다.'],['주차장태양광','new','주차장 위에 카포트를 세워 그늘과 전기를 함께 얻습니다.'],STORE,['공공시설','',PUB[2]],['RE100','new','재생에너지 전기가 필요한 기업에 전기를 팔거나, 그 기업의 건물에 설치하는 방법을 안내합니다.'],['모듈','','1㎡에 약 3kg인 초경량 모듈의 특징과 일반 모듈과의 차이를 설명합니다.'],['영농형 태양광','wait','농사를 계속 지으면서 같은 땅에서 전기를 만드는 방식입니다.'],['햇빛소득마을','wait','마을이 함께 발전소를 짓고 수익을 주민이 나누는 사업입니다.'],['BIPV','wait','건물일체형 태양광입니다. 모듈을 외벽이나 지붕 자재로 쓰며, 새로 짓는 건물에 알맞습니다.'],['한전수전합리화사업','wait','공장이 전기를 받는 방식을 바꾸어 기본요금을 줄이는 사업입니다.']]],
 ['안전관리',[['시공 방법','','지붕에 붙이는 시공 순서와 자재, 구조 검토 절차를 설명합니다.'],['품질 보증','','모듈 보증 조건과 책임 범위를 안내합니다.']]],
 ['포트폴리오',[['발전사업','','발전사업으로 시공한 현장을 지역과 용량, 사진으로 보여 줍니다.'],['자가소비','new','자가소비로 시공한 현장을 모읍니다. 보여 줄 현장이 있어야 엽니다.'],['토지','new','땅에 시공한 현장을 모읍니다. 보여 줄 현장이 있어야 엽니다.']]],
 ['고객센터',[['상담신청','','주소와 연락처를 남기는 화면입니다.'],['공지사항','','회사 소식과 안내를 올립니다.'],['자주묻는질문','','비용, 절차, 설치 조건에 대한 답을 모았습니다.'],['진행 현황 조회','','계약한 고객이 공사 진행 단계를 확인합니다.']]]],
 cta:'모든 화면 아래에 "무료견적 · 전화문의 · 카톡상담" 버튼이 늘 보이고, 사업 화면 끝에서 사업지 주소를 받습니다.',
 home:[
 ['hero',{t:'대표 영상과 한 문장',s:'시공 현장을 드론으로 찍은 영상이 크게 나옵니다'},'대표 영상','어떤 일을 하는 회사인지 영상으로 먼저 보여 줍니다. 드론 영상이 필요합니다.'],
 ['price',{t:'오늘의시세',c:['SMP (전기 판매 가격)','REC (재생에너지 인증서 가격)','SMP + REC']},'오늘의시세','그날 전기를 팔 때의 가격입니다. 매일 자동으로 가져오는 기능을 새로 만들어야 합니다.'],
 ['cards',{t:'상품소개',c:['발전사업','산업단지 태양광','자가소비','토지태양광'],b:'사업소개 전체 보기'},'상품소개','주력 사업 4개를 크게 보여 주고 사업소개로 보냅니다.'],
 ['cards',{t:'시공사례',tabs:['발전사업','자가소비'],c:['현장 이름 · 용량','현장 이름 · 용량','현장 이름 · 용량'],b:'포트폴리오 보기'},'시공사례','사업별로 나누어 보여 줍니다. 자가소비 탭은 보여 줄 현장이 있어야 합니다.'],
 ['list',{t:'뉴스',c:['언론 기사 제목','언론 기사 제목']},'뉴스','언론에 나온 기사를 연결합니다. 기사가 생기면 엽니다.'],
 ['list',{t:'원솔라 소식',c:['공지·블로그 글 제목','공지·블로그 글 제목']},'원솔라 소식','공지사항과 블로그 글을 보여 줍니다.'],
 ['cards',{t:'태양광 콘텐츠',c:['영상','영상','영상']},'태양광 콘텐츠','유튜브 영상을 모아 보여 줍니다. 영상이 생기면 엽니다.'],
 ['logos',{t:'파트너사',c:['로고','로고','로고','로고','로고']},'파트너사','함께하는 회사의 로고를 보여 줍니다.'],
 ['foot',{c:['무료견적','전화문의','카톡상담']},'아래 고정 버튼','어느 위치에서나 화면 아래에 늘 보입니다.']],
 good:['사업 범위가 넓고 든든해 보입니다','사업이 늘면 한 줄씩 더하면 됩니다'],care:['처음 온 분은 13개 가운데 무엇이 맞는지 스스로 골라야 합니다','시세, 뉴스, 영상은 꾸준히 채워야 합니다','사업마다 보여 줄 사진과 실적, 상담할 분이 필요합니다'],
 cmp:['사업소개 한 메뉴에 13개','대표 영상과 오늘의시세','사업을 골라 읽은 뒤 주소 남기기','회사 규모와 사업 범위를 보여 줄 때']},
3:{title:'내게 맞는 사업을 찾아 주는 구성',lead:'질문 5개에 답하면 알맞은 사업을 먼저 알려 드리고, 무료 진단과 견적으로 이어집니다. 아래에서 직접 눌러 보세요.',
 menu:[['내게 맞는 사업 찾기',[['5단계 진단','new','첫 화면의 질문 5개를 한 화면으로 엽니다.'],['예상 수익 계산','','용량을 아는 분이 바로 계산합니다.']]],['사업소개',[ROOF,STORE,PUB,['모든 사업 한눈에','new','토지, 자가소비, 주차장, RE100과 준비 중인 영농형, 햇빛소득마을, 건물일체형, 한전 수전 합리화를 한 화면에서 짧게 소개합니다.']]],['초경량 모듈',[['모듈 소개','',LIGHT[0][2]],LIGHT[1],LIGHT[2]]],['시공 사례',CASES],['회사소개',ABOUT],['고객지원',HELP]],
 cta:'어느 화면에서나 "무료 진단 받기" 버튼이 보입니다.',
 home:[
 ['quiz',{t:'어디에 설치하고 싶으신가요?',c:['공장·창고 지붕','축사 지붕','상가·매장','땅·농지']},'5단계 진단','들어오자마자 첫 질문이 나옵니다. 위에서 눌러 보신 화면입니다.'],
 ['form',{t:'알맞은 사업은 지붕 발전사업입니다',c:['설치할 곳 주소','넓이','연락처'],b:'무료 진단과 견적 받기'},'결과와 신청','질문 5개에 답하면 같은 자리에서 결과로 바뀌고, 바로 주소를 받습니다.'],
 ['cards',{t:'우리와 비슷한 현장',c:['현장 이름 · 용량','현장 이름 · 용량','현장 이름 · 용량'],b:'시공 사례 보기'},'시공 사례','실제 시공한 현장으로 믿음을 드립니다.'],
 ['split',{t:'무게 때문에 어렵다고 들으셨다면',c:['초경량 모듈<br><strong>1㎡에 약 3kg</strong>','일반 모듈(구조물 포함)<br><strong>1㎡에 약 40kg</strong>'],b:'초경량 모듈 알아보기'},'초경량 모듈','무게 차이를 한눈에 보여 주고 모듈 메뉴로 보냅니다.'],
 ['steps',{t:'신청하시면 이렇게 진행됩니다',c:['주소로 건물과 한전 전선 확인','전화 상담','견적서 보내 드리기'],b:'무료 진단 받기'},'진단부터 견적까지','신청한 뒤 무엇을 받는지 순서대로 보여 줍니다.'],
 ['foot',{c:['대표번호','무료 진단 받기','진행 현황 조회']},'하단','대표번호와 바로 가기, 회사 정보가 있습니다.']],
 good:['태양광을 몰라도 답만 고르면 내게 맞는 사업을 알 수 있습니다','상담 전에 공간, 목적, 크기를 미리 알 수 있습니다'],care:['진단 뒤 빠르게 연락드릴 담당자가 필요합니다','답에 따라 추천하는 기준을 함께 확인해야 합니다'],
 cmp:['진단 결과로 알맞은 사업을 먼저 안내','질문 5개','진단 결과를 본 자리에서 바로 신청','문의와 견적 신청을 늘릴 때']}};

/* ---- 진단: 질문과 추천 기준 ---- */
var B={roof:['지붕 발전사업','지붕에서 만든 전기를 팔아 수익을 내는 방식입니다.'],self:['자가소비 태양광','만든 전기를 직접 써서 매달 내는 전기요금을 줄이는 방식입니다.'],store:['매장·주택 태양광','지붕이나 어닝, 카포트에 설치해 전기요금을 줄이는 방식입니다.'],park:['주차장 태양광','주차 공간은 그대로 쓰면서 그 위에서 전기를 만드는 방식입니다.'],land:['토지 태양광','비어 있는 땅에 발전소를 짓고 전기를 파는 방식입니다.'],farm:['영농형 태양광','농사를 계속 지으면서 같은 땅에서 전기를 만드는 방식입니다.',1],village:['햇빛소득마을','마을이 함께 발전소를 짓고 수익을 주민이 나누는 방식입니다.',1],bipv:['건물일체형 태양광(BIPV)','태양광 모듈을 외벽이나 지붕 자재로 쓰는 방식입니다. 설계 단계에서 검토하는 것이 좋습니다.',1],pub:['공공시설 태양광','시민이 이용하는 쉼터, 주차장, 건물에 설치하는 방식입니다.'],kepco:['한전 수전 합리화','전기를 받는 방식을 바꾸어 기본요금을 줄이는 방식입니다.',1]};
var ROOFS=['factory','barn','store','home'];
function steps(a){var s=a.space,q=[
 ['space','어디에 설치하고 싶으신가요?','가장 가까운 곳을 하나 골라 주세요.',[['factory','공장·창고 지붕'],['barn','축사 지붕'],['store','상가·매장'],['home','주택'],['parking','주차장'],['land','땅·농지'],['newbuild','새로 지을 건물'],['public','공공시설'],['village','마을 공동 부지']]],
 ['goal','무엇을 가장 원하시나요?','',[['sell','전기를 팔아 수익 내기'],['save','전기요금 줄이기'],['re100','거래처의 재생에너지 요구(RE100) 대응'],['any','아직 잘 모르겠어요']]]];
 if(s==='home'||s==='public'||s==='village')q[1][3].splice(2,1);
 var st={land:['지금 그 땅을 어떻게 쓰고 계신가요?',[['farm','농사를 짓고 있어요'],['empty','비어 있어요'],['any','잘 모르겠어요']]],parking:['주차장에 지붕이 있나요?',[['no','없어요'],['yes','있어요'],['any','잘 모르겠어요']]],newbuild:['지금 어느 단계인가요?',[['pre','설계 전이에요'],['mid','설계하고 있어요'],['build','공사하고 있어요']]],public:['어떤 시설인가요?',[['rest','공원·쉼터'],['bld','건물 지붕'],['car','주차장']]],village:['설치할 땅이 있나요?',[['yes','있어요'],['find','찾고 있어요'],['any','잘 모르겠어요']]]}[s]||['건물 상태는 어떤가요?',[['ok','특별한 문제는 없어요'],['weak','낡았거나, 무게 때문에 어렵다고 들었어요'],['any','잘 모르겠어요']]];
 q.push(['state',st[0],'',st[1]]);
 q.push(s==='home'?['size','한 달 전기요금은 얼마쯤인가요?','',[['s','5만 원 아래'],['m','5만~15만 원'],['l','15만 원 넘게'],['any','잘 모르겠어요']]]:['size','넓이는 어느 정도인가요?','대략이면 충분합니다.',[['s','100평 아래'],['m','100~500평'],['l','500평 넘게'],['any','잘 모르겠어요']]]);
 q.push(['money','비용은 어떻게 준비하실 생각인가요?','',s==='public'||s==='village'?[['has','예산이 있어요'],['plan','예산을 준비하고 있어요'],['any','상담하면서 정할게요']]:[['own','직접 투자할게요'],['loan','대출을 함께 쓰고 싶어요'],['low','초기 비용을 줄이고 싶어요'],['any','상담하면서 정할게요']]]);
 return q}
function recommend(a){var s=a.space,cut=a.goal==='save'||a.goal==='re100',r;
 if(s==='factory')r=cut?['self',a.goal==='save'?'kepco':'roof']:['roof','self'];
 else if(s==='barn')r=cut?['self','roof']:['roof','self'];
 else if(s==='store')r=a.goal==='sell'?['roof','store']:['store','self'];
 else if(s==='home')r=['store',null];
 else if(s==='parking')r=['park',cut?'self':'roof'];
 else if(s==='land')r=a.state==='farm'?['farm','land']:['land','farm'];
 else if(s==='newbuild')r=['bipv',cut?'self':'roof'];
 else if(s==='public')r=['pub',a.state==='car'?'park':'self'];
 else r=['village','land'];
 return {main:r[0],alt:r[1],light:ROOFS.indexOf(s)<0?'':a.state==='weak'?'초경량 모듈은 1㎡에 약 3kg입니다. 무게나 보강 공사 때문에 포기했던 지붕도 다시 검토할 수 있습니다.':'1㎡에 약 3kg이라 지붕에 주는 무게 부담이 작고, 모듈을 고정하려고 지붕에 구멍을 뚫지 않습니다.'}}

var $=function(q){return document.querySelector(q)},esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var cur=0,ans={},at=0;
function tag(k){return k?'<span class="tag '+k+'">'+TAG[k]+'</span>':''}
function news(n){var c=0;S[n].menu.forEach(function(m){m[1].forEach(function(p){if(p[1]==='new'||p[1]==='wait')c++})});return c}
function show(n){cur=n;var d=S[n];
 document.querySelectorAll('.tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.t==n)});
 $('#main').innerHTML='<div class="lead"><div class="in"><h1>시안 '+n+'<br>'+d.title+'</h1><p>'+d.lead+'</p></div></div>'
 +(n==3?'<section class="stage" aria-label="5단계 진단 체험"><div class="in" id="quiz"></div></section>':'')
 +'<section class="sec'+(n==3?'':' soft')+'"><div class="in"><h2>메뉴 구성</h2><p>항목을 누르면 어떤 화면인지 설명이 나옵니다.</p><div class="gnb"><div class="cols'+(d.wide?' wide':'')+' n'+d.menu.length+'">'
 +d.menu.map(function(m,i){return '<div class="col"><h3>'+m[0]+'</h3><div class="sub">'+m[1].map(function(p,j){return '<button class="pg" aria-pressed="false" data-p="'+i+','+j+'">'+p[0]+tag(p[1])+'</button>'}).join('')+'</div></div>'}).join('')
 +'</div><div class="info" id="info" aria-live="polite"></div><div class="cta-line">'+d.cta+'</div></div></div></section>'
 +'<section class="sec'+(n==3?' soft':'')+'"><div class="in"><h2>홈 화면 구성</h2><p>위에서 아래로 내려가며 보이는 순서입니다. 회색은 사진이나 영상이 들어갈 자리입니다.</p><ol class="home"><li class="w-top"><div class="wf"><b>ONE SOLAR</b><span>'+d.menu.map(function(m){return m[0]}).join('</span><span>')+'</span></div></li>'+d.home.map(function(h){return '<li><div class="wf w-'+h[0]+'">'+wire(h[0],h[1])+'</div><div class="nt"><b>'+h[2]+'</b><p>'+h[3]+'</p></div></li>'}).join('')+'</ol></div></section>'
 +'<section class="sec'+(n==3?'':' soft')+'"><div class="in two"><div><h2>좋은 점</h2><ul>'+d.good.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div><div><h2>살펴볼 점</h2><ul>'+d.care.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div></div></section>';
 pick(n==1?'2,0':'1,0');if(n==3){ans={};at=0;quiz()}}
function wire(k,w){var c=(w.c||[]).map(function(x){return '<li>'+(k==='cards'?'<i class="ph"></i>':'')+'<span>'+x+'</span></li>'}).join('');
 return (w.t?'<p class="wt">'+w.t+'</p>':'')+(w.s?'<p class="ws">'+w.s+'</p>':'')+(w.tabs?'<p class="wtabs"><span>'+w.tabs.join('</span><span>')+'</span></p>':'')+(c?'<ul>'+c+'</ul>':'')+(w.b?'<span class="wb">'+w.b+'</span>':'')}
function pick(k){var a=k.split(','),m=S[cur].menu[a[0]],p=m[1][a[1]];
 document.querySelectorAll('.pg').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===k)});
 $('#info').innerHTML='<b>'+m[0]+' › '+p[0]+'</b>'+tag(p[1])+'<p>'+p[2]+'</p>'}
function quiz(focus){var q=steps(ans),h;
 if(at<5){var s=q[at];h='<div class="prog"><span>'+(at+1)+' / 5</span><div class="bar"><i class="w'+(at+1)+'"></i></div></div><h2 tabindex="-1">'+s[1]+'</h2>'+(s[2]?'<p class="help">'+s[2]+'</p>':'')+'<div class="opts">'+s[3].map(function(o){return '<button data-o="'+o[0]+'" aria-pressed="'+(ans[s[0]]===o[0])+'">'+o[1]+'</button>'}).join('')+'</div>'+(at?'<button class="lnk" data-back>이전 질문</button>':'')}
 else{var r=recommend(ans),m=B[r.main],al=r.alt&&B[r.alt],sum=q.slice(0,5).map(function(s){return s[3].filter(function(o){return o[0]===ans[s[0]]})[0][1]}).join(' · ');
 h='<div class="res"><p>고객님께 알맞은 사업은</p><h2 tabindex="-1">'+m[0]+'입니다</h2><p class="why">'+m[1]+(m[2]?' 원솔라가 준비하고 있는 사업이라, 진행할 수 있는지 상담에서 먼저 확인해 드립니다.':'')+'</p><dl><div><dt>알려 주신 내용</dt><dd>'+sum+'</dd></div>'+(al?'<div><dt>함께 볼 사업</dt><dd>'+al[0]+tag(al[2]?'wait':'')+'<br>'+al[1]+'</dd></div>':'')+(r.light?'<div><dt>초경량 모듈이라면</dt><dd>'+r.light+'</dd></div>':'')+'</dl>'
 +'<div class="ask"><h3>얼마나 이익이 되는지는 주소와 넓이를 알아야 정확합니다</h3><p>알려 주시면 가능한 태양광 사업을 비교해 무료로 진단하고, 견적서를 보내 드립니다.</p><form id="f" novalidate><div class="fields"><label class="full">설치할 곳 주소<input name="a" autocomplete="off" placeholder="예: 충남 ○○군 ○○면"></label><label>'+(ans.space==='home'?'지붕 넓이 (모르면 비워 두세요)':'넓이 (모르면 비워 두세요)')+'<input name="s" inputmode="numeric" autocomplete="off" placeholder="예: 300평"></label><label>연락처<input name="t" inputmode="tel" autocomplete="off" placeholder="010-1234-5678"></label></div><button class="btn">무료 진단과 견적 받기</button><p class="done" id="done" role="status"></p><p class="note">체험용 화면입니다. 적은 내용은 저장되거나 전송되지 않습니다.</p></form></div><button class="lnk" data-re>처음부터 다시 하기</button></div>'}
 $('#quiz').innerHTML=h;if(focus){var e=$('#quiz h2');e.focus({preventScroll:true});var y=$('.stage').getBoundingClientRect().top+scrollY-$('.top').offsetHeight;scrollTo(0,y)}}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.t){show(+b.dataset.t);scrollTo(0,0)}
 else if(b.dataset.p){pick(b.dataset.p);if(innerWidth<=1000)b.after($('#info'))}
 else if(b.dataset.o){var k=steps(ans)[at][0];if(k==='space'&&ans.space!==b.dataset.o)ans={};ans[k]=b.dataset.o;at++;quiz(1)}
 else if('back' in b.dataset){at--;quiz(1)}
 else if('re' in b.dataset){ans={};at=0;quiz(1)}});
document.addEventListener('submit',function(e){e.preventDefault();$('#done').textContent='실제 홈페이지에서는 여기서 접수되고, 담당자가 연락드립니다.'});
$('#cmp').innerHTML='<thead><tr><td></td><th>시안 1</th><th>시안 2</th><th>시안 3</th></tr></thead><tbody>'+['사업을 보여 주는 방법','첫 화면의 시작','상담까지 가는 길','잘 맞는 경우'].map(function(t,i){return '<tr><th>'+t+'</th>'+[1,2,3].map(function(n){return '<td data-n="시안 '+n+'">'+S[n].cmp[i]+'</td>'}).join('')+'</tr>'}).join('')+'<tr><th>더 만들 화면</th>'+[1,2,3].map(function(n){return '<td data-n="시안 '+n+'">'+(news(n)?news(n)+'개':'없음')+'</td>'}).join('')+'</tr></tbody>';
show(1);
