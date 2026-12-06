/* 티움 소식 게시판 공통 데이터
   news.html 과 index.html 에서 공유합니다.
   이 파일을 수정·배포하면 소식 게시판과 메인 '티움 최신 소식'에
   동시에, 모든 방문자·기기에 반영됩니다. */

window.NEWS_TABS = [
  { cat: 'all',    label: '전체' },
  { cat: 'edu',    label: '교육·연구' },   // 교수학습 + 연구·데이터 + 러닝센터 통합
  { cat: 'notice', label: '공지' }
];

window.NEWS_POSTS = [
  /* 쌍핵각성 캠프 소식(news-camp1)은 2026-07 미개최 결정으로 숨김 —
     원문은 _archive/camp-ssanghaek-2026.html 에 보관 */
  {
    id: 'news-fa2-recruit', pin: true, category: 'notice', categoryLabel: '공지',
    title: '제2기 미래아카데미 협약 체결 — 12월 7일(월)부터 2기 모집',
    summary: '재단법인 대한민국역사와미래와 사단법인 티움이 제2기 미래아카데미를 함께 열기 위한 공동업무협력협약을 맺었습니다. 2기는 2027년 1월 9일(토) 개강해 12주 동안 진행하며, 12월 7일(월)부터 참가자를 모집합니다.',
    date: '2026.12.06', author: '티움 사무국', views: 0,
    image: 'assets/images/news/fa2-agreement-06.jpg',
    content: `
      <p>재단법인 대한민국역사와미래(이사장 손병두)와 사단법인 티움(이사장 고봉익)이 <strong>제2기 미래아카데미</strong>를 함께 열기 위한 공동업무협력협약을 맺고, 기부약정서에도 함께 서명했습니다. 제1기에 이어 2기도 재단이 주최하고 티움이 주관합니다.</p>
      <p style="margin:22px 0 6px;"><img src="assets/images/news/fa2-agreement-06.jpg" alt="공동업무협력협약서와 기부약정서를 들고 기념 촬영하는 양 기관 대표" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">공동업무협력협약서와 기부약정서를 함께 들고</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/fa2-agreement-04.jpg" alt="협약서에 날인하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/fa2-agreement-05.jpg" alt="협약서에 날인하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/fa2-agreement-02.jpg" alt="협약서를 확인하며 날인하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/fa2-agreement-03.jpg" alt="협약서에 날인하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">협약서와 기부약정서에 날인하는 양 기관</p>

      <h4>제2기 한눈에 보기</h4>
      <ul>
        <li><strong>기간</strong> · 2027년 1월 9일(토) ~ 4월 3일(토), 12회 (2월 6일 설 연휴 휴강)</li>
        <li><strong>시간·장소</strong> · 매주 토요일 오후 2~6시, 서울 (1기와 같은 장소. 개강식은 온드림 소사이어티)</li>
        <li><strong>정원</strong> · 24명(분야별 4명) 기준, 지원자가 많으면 30명까지</li>
        <li><strong>수강료</strong> · 10만원</li>
      </ul>

      <h4>모집·선발 일정</h4>
      <ul>
        <li><strong>12월 7일(월)</strong> · 모집 공고, 지원서 접수 시작</li>
        <li><strong>12월 28일(월)</strong> · 접수 마감</li>
        <li><strong>12월 28일(월) ~ 31일(목)</strong> · 인터뷰</li>
        <li><strong>2027년 1월 4일(월)</strong> · 합격 발표</li>
        <li><strong>1월 9일(토)</strong> · 개강</li>
      </ul>
      <p>지원서와 함께 서면 사전질문(지원 동기, 관심 분야와 그 안에서 보는 문제, 나의 삶의 기준 · 문항당 500자 내외)을 받고, 이어 화상 인터뷰를 합니다. 지원자 모두에게 같은 질문을 드립니다.</p>

      <h4>2기는 이렇게 진행합니다</h4>
      <p>미래아카데미는 수료할 때 어떤 리더가 되어 있을지, 12주 뒤 어떤 결과물을 내놓을지를 첫날 먼저 보여 드리고 시작합니다. 강의로 끝나지 않고, 디자인씽킹 팀 프로젝트로 실제 문제를 풀어 본 뒤 수료 후 멘토링으로 이어집니다.</p>
      <ul>
        <li><strong>Input Ⅰ · 기준을 세우다 (1~3회)</strong> — 인재상과 결과물, 변하지 않는 가치, AI 시대의 변화. 전원 3분 스피치로 서로를 알아 갑니다.</li>
        <li><strong>Input Ⅱ · 분야를 채우다 (4~7회)</strong> — 법·제도, 교육·가정, 정치·외교안보, 경제·기업가정신, 문화·미디어, 시민사회·NGO 여섯 분야 현장 강의와 건국사 특강.</li>
        <li><strong>Practice · 팀으로 부딪히다 (8~11회)</strong> — 관심 분야로 팀을 꾸려 실제 문제를 정하고 해법을 만듭니다. 1기보다 수준을 높인 디자인씽킹 프로젝트입니다.</li>
        <li><strong>Output · 내면화 (12회)</strong> — 성과 공유회와 수료식. 팀 발표와 개인 1분 피칭.</li>
        <li><strong>Network · 함께 새로워지다 (수료 후)</strong> — 멘토와 6개월 이상 만나며 배운 대로 살아 보고, 1·2기 동문 모임으로 이어집니다.</li>
      </ul>
      <p>2기에는 <strong>리더십 코칭</strong>이 새로 생겼습니다. 강의가 아니라 훈련으로, 하루 계획 세우기와 관심 분야 정보 모으기 같은 생활 습관에서 시작해 도전하는 힘과 마음 관리까지 다룹니다.</p>

      <h4>함께하는 강사진</h4>
      <p>조평세 박사, 정승인 대표, 최지혜 대표, 김형석 전 독립기념관장, 함재봉 전 아산정책연구원장, 김수연·서응교 교수, 임진기 상임대표, 고봉익 이사장이 함께하며, 분야 강사는 계속 모시고 있습니다.</p>

      <p style="margin-top:24px;">자세한 과정 안내는 <a href="future-academy.html#fa2">미래아카데미 페이지</a>에서 볼 수 있습니다. 2기 지원은 <a href="https://forms.gle/avD5hpeuxzkZ794T7" target="_blank" rel="noopener"><strong>지원서(구글 폼)</strong></a>로 받습니다(12월 7일~28일). 서면 질문 네 개는 <a href="assets/files/future-academy-2-written-questions.docx" download="제2기_미래아카데미_서면질문_작성용.docx">작성용 파일(워드)</a>에 미리 써 두었다가 붙여 넣으시면 편합니다. 문의는 <a href="mailto:johnchoi@tieum.org">johnchoi@tieum.org</a>로 보내 주세요.</p>
    `
  },
  {
    id: 'news-pyex2026', pin: true, category: 'notice', categoryLabel: '공지',
    title: '국경을 넘는 청년, AI로 함께 문제를 푼다 — 티움, 태평양아시아협회와 PYEX 2026 공동 주최',
    summary: '11월 22~24일, 티움이 태평양아시아협회와 함께 PYEX 2026을 주최했습니다. 아시아·아프리카 8개국 대표단과 청년 AI 교육 협력 모델 ‘PYEX Youth AI Alliance’를 함께 설계하고, 서울 공동선언에 서명한 뒤 국회에서 함께 낭독했습니다.',
    date: '2026.11.24', author: '티움 사무국', views: 0,
    image: 'assets/images/news/pyex2026-03.jpg',
    content: `
      <p>사단법인 티움(이사장 고봉익)은 11월 22일부터 24일까지 태평양아시아협회(회장 김범수)와 함께 <strong>&lsquo;PYEX 2026 국제포럼&rsquo;</strong>을 주최했습니다. 아시아·아프리카 8개국의 대학·기관 대표들이 서울에 모여, AI 시대에 청년들이 국경을 넘어 함께 배우고 문제를 푸는 길을 논의했습니다.</p>
      <p style="margin:22px 0 6px;"><img src="assets/images/news/pyex2026-03.jpg" alt="PYEX 2026 공동설계 그룹 출범 — 중앙대학교 서울 서밋 참가자 단체사진" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">PYEX 2026 공동설계 그룹 출범 (11월 23일, 중앙대학교)</p>

      <h4>22일 — 각국 대표단과의 만찬</h4>
      <p>행사 첫날 저녁, 티움은 광화문 진진수라에서 열린 환영 만찬에 참석해 각국 대표들과 인사를 나누고 교제했습니다. 다음 날 서밋에서 함께 설계할 협력에 앞서, 서로의 교육 현장과 청년들의 이야기를 나누는 자리였습니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-01.jpg" alt="PYEX 2026 환영 만찬 — 각국 대표단과 교제하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-02.jpg" alt="만찬을 마치고 광화문에서 인도네시아 대표단과 함께" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">광화문에서 열린 환영 만찬, 그리고 만찬 후 광화문에서</p>

      <h4>23일 오전 — 태재대학교 방문</h4>
      <p>23일 오전에는 티움이 주선한 일정으로 대표단이 태재대학교를 방문했습니다. 대표단은 AI를 활용한 혁신 교육 사례를 듣고 캠퍼스를 둘러보며, 오후 서밋에서 나눌 논의의 실마리를 얻었습니다.</p>

      <h4>23일 오후 — 중앙대학교 공동설계 서밋</h4>
      <p>오후 3시부터는 중앙대학교 대학원회의실에서 &lsquo;PYEX 2026 서울 서밋&rsquo;이 열렸습니다. 행사 운영은 시넥스(SYNNEX)가 주관했고, 중앙대학교 AI교육원이 파트너로 함께했습니다. 서밋은 박세현 중앙대학교 총장의 환영사로 문을 열었습니다. 중앙대학교에서 서밋을 열기까지는 티움 전문위원인 김형주 중앙대학교 교수의 도움이 컸습니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-04.jpg" alt="PYEX 2026 서울 서밋 개회 — 중앙대학교 대학원회의실" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-05.jpg" alt="박세현 중앙대학교 총장 환영사" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">서밋 개회와 박세현 중앙대학교 총장의 환영사</p>
      <p>고봉익 이사장은 <strong>「AI 시대의 위협과 기회」</strong>를 주제로 비전 스피치를 했습니다. AI는 청년들 사이에 다리를 놓을 수도, 새로운 벽을 세울 수도 있으며, 위협과 기회를 가르는 것은 기술이 아니라 교육이라고 말했습니다. 이어 최주안 사무국장이 <strong>&lsquo;PYEX Youth AI Alliance&rsquo;</strong>를 제안했습니다. AI 전문가 몇 명을 기르는 대신, 자기 전공에 AI를 활용해 지역과 나라의 문제를 푸는 청년을 함께 기르자는 내용으로, 완성된 계획이 아니라 참가국과 함께 다듬어 갈 초안으로 제시되었습니다. 이 협력 모델을 담은 교육협력제안서를 만드는 과정에서는 티움 전문위원인 서응교 단국대학교 교수가 많은 도움을 주었습니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-06.jpg" alt="고봉익 이사장 비전 스피치 「AI 시대의 위협과 기회」" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-07.jpg" alt="최주안 사무국장 PYEX Youth AI Alliance 제안" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">고봉익 이사장의 비전 스피치와 최주안 사무국장의 Youth AI Alliance 제안</p>
      <p>이어진 국가별 발표에서는 에티오피아, 인도네시아, 카자흐스탄, 라오스, 베트남, 네팔, 튀르키예의 기관들이 각자 학생들이 마주한 현실과 청년 교류의 경험을 나눴습니다. 인도네시아에서는 가자마다대학교 Suray Agung Nugroho 부학장이 발표했습니다. 이후 세 가지 질문으로 함께 설계하는 공동설계 라운드가 이어졌습니다.</p>
      <ul>
        <li>AI로 가장 풀고 싶은 우리 지역의 문제는 무엇인가?</li>
        <li>한국과 함께 가장 먼저 해 보고 싶은 것은 무엇인가?</li>
        <li>이 협력을 이어 가려면 무엇이 필요한가?</li>
      </ul>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-08.jpg" alt="국가별 발표 — 에티오피아 하람베대학교" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-09.jpg" alt="국가별 발표 — 네팔" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-10.jpg" alt="국가별 발표 — 가자마다대학교 Suray Agung Nugroho 부학장" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">국가별 발표 — 에티오피아, 네팔, 인도네시아</p>
      <p style="margin:22px 0 6px;"><img src="assets/images/news/pyex2026-11.jpg" alt="공동설계 라운드 — Now, let’s hear your voices" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">세 가지 질문으로 함께 설계한 공동설계 라운드</p>
      <p>나라마다 문제는 달랐지만 바람은 같았습니다. 학생들은 AI를 &lsquo;배워야 할 과목&rsquo;만이 아니라 자기 지역의 문제를 푸는 &lsquo;도구&rsquo;로 원했고, 자기 언어와 문화가 AI 시대에 설 자리를 잃지 않기를 바랐습니다. 서밋은 모든 참가 기관이 <strong>&lsquo;국경 없는 청년 AI 교육에 관한 서울 공동선언&rsquo;</strong>에 서명하며 마무리되었습니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-12.jpg" alt="서울 공동선언에 서명하는 각국 대표단" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-13.jpg" alt="선언문 합의 순서" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-14.jpg" alt="참가 기관과의 기념 촬영" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">서울 공동선언 서명과 기념 촬영</p>

      <h4>24일 — 국회에서 결과 공유와 공동선언 낭독</h4>
      <p>24일 오후에는 국회의원회관 제3세미나실에서 &lsquo;PYEX 2026 국제포럼 — Youth Without Borders: AI와 국제교류의 미래&rsquo;가 열렸습니다. 김범수 태평양아시아협회 회장이 좌장을 맡았고, 김용태 국회의원이 함께했습니다. 이재성 중앙대학교 AI대학원·AI교육원 원장은 화답 발언으로 힘을 보탰습니다.</p>
      <p>티움이 맡은 순서에서 고봉익 이사장은 전날 중앙대학교에서 열린 공동설계 회의의 결과를 발표하고, 협력의 네 갈래 길을 소개했습니다.</p>
      <ol>
        <li><strong>함께 배웁니다.</strong> 온라인 공동 과정을 열고, 수료한 학생에게 공동 수료증과 디지털 배지를 드립니다. 학점 인정은 각 대학이 스스로 정합니다.</li>
        <li><strong>함께 해결합니다.</strong> 한국 청년과 현지 학생이 한 팀이 되어, 현지가 정한 문제를 AI로 풉니다. 결과물은 현지에서 실제로 쓰이는 도구여야 합니다.</li>
        <li><strong>함께 연결됩니다.</strong> 배운 청년이 &lsquo;AI 서포터즈&rsquo;가 되어 다음 청년을 가르치고, 해마다 포럼에서 다시 만납니다.</li>
        <li><strong>함께 남깁니다.</strong> 각국의 언어와 문화 자료를 AI에 담되, 그 데이터는 언제나 그 나라와 그 공동체의 것입니다.</li>
      </ol>
      <p>네 길의 원칙은 &lsquo;부담 없는 시작&rsquo;입니다. 첫 단계는 비용도 법적 의무도 없으며, 각 기관이 할 수 있는 만큼부터 시작해 신뢰가 쌓이는 만큼 깊어집니다. 고 이사장은 <strong>&ldquo;오늘 발표할 공동선언은 양해각서가 아닙니다. 참가자 모두가 이 길을 함께 설계하겠다는 약속입니다.&rdquo;</strong>라고 강조했습니다. 그리고 국회와 정부에는 청년 국제교류가 AI 시대에 맞게 한 걸음 나아가도록 관심을, 기업과 기관에는 청년들의 첫 프로젝트에 파트너로 함께해 줄 것을 당부했습니다.</p>
      <p>이어 네팔과 에티오피아 대표가 청년 교류와 디지털 도구에 관한 자국 사례를 발표했습니다. 끝으로 참가자들이 함께 공동선언문을 낭독하고 기념 촬영을 하며, 티움이 맡은 순서를 마쳤습니다.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-15.jpg" alt="국회 포럼 — 공동설계 회의 결과를 발표하는 고봉익 이사장" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-16.jpg" alt="이재성 중앙대학교 AI대학원·AI교육원 원장 화답 발언" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">국회 포럼 — 공동설계 회의 결과 발표와 화답 발언</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/pyex2026-17.jpg" alt="서명된 공동선언문을 든 에티오피아 대표단" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/pyex2026-18.jpg" alt="서명된 공동선언문을 든 참가 대표단" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">국경을 넘어 한 팀으로 — 서명된 공동선언문과 함께</p>

      <h4>다음 단계</h4>
      <p>참가 기관들은 2027년 1월부터 석 달 동안 매달 한 번 온라인으로 모여 PYEX Youth AI Alliance 협력 모델을 함께 다듬고, 그 결과를 2027년 연례 포럼에서 나눌 예정입니다. 티움은 레바논, 폴란드, 네팔의 교육 현장에서 청년들과 함께해 온 AI 교육봉사 경험을 바탕으로 사무국과 교육 운영을 맡아, 이 약속이 선언에서 끝나지 않도록 성실히 준비하겠습니다.</p>
      <p style="margin:24px 0;padding:16px 20px;border-radius:10px;background:#f0f5fb;">📌 행사 개요·현장 사진·국내외 언론 보도는 <a href="pyex2026/"><strong>PYEX 2026 국제포럼 페이지</strong></a>에서 한눈에 볼 수 있습니다.</p>
      <p><strong>국경을 넘는 청년, Youth Without Borders.</strong> 함께해 주신 각국 대표단과 태평양아시아협회, 중앙대학교, 태재대학교, 그리고 모든 분께 감사드립니다.</p>
      <p style="font-size:13px;color:#718096;">참가 기관(서명문 기준): 에티오피아 하람베대학교 · 인도네시아 인도네시아국립대학교(UI), 가자마다대학교(UGM) · 카자흐스탄 투란대학교, 둘라티대학교 · 라오스 수파누봉대학교 · 네팔 네팔기자연맹(FNJ) · 튀르키예 Global Big Dream School·소망의 탑 센터 · 베트남 동나이기술대학교(DNTU) · 한국 남서울대학교, 중앙대학교 AI교육원(파트너)</p>
    `
  },
  {
    id: 'news-aischool-2-review', pin: true, category: 'notice', categoryLabel: '공지',
    title: 'AI 수다방 두 번째 시간 — "배우는 날이 아니라, 장만하는 날입니다"',
    summary: '10월 7일, 용인 기흥 북카페 꿈꾸는 정원에서 AI 수다방 두 번째 시간이 열렸습니다. 참석자 한 분 한 분이 집에 돌아가 바로 쓸 AI 도구 세 가지를 직접 만들었습니다.',
    date: '2026.10.07', author: '티움 사무국', views: 0,
    image: 'assets/images/news/sudabang2-01.jpg',
    content: `
      <p>지난 10월 7일, 용인 기흥의 북카페 <strong>꿈꾸는 정원</strong>에서 티움 AI 수다방 두 번째 시간이 열렸습니다. 이번 주제는 <strong>&ldquo;오늘 바로 3개 만들어 갑니다&rdquo;</strong>였습니다. 강의를 듣고 끝나는 자리가 아니었습니다. 집에 돌아가 내 휴대폰에서 바로 쓸 AI 도구 세 가지를 참석자 한 분 한 분이 직접 만들었습니다. 1회차에 오지 못한 분들도 앱 설치와 첫 인사부터 함께 시작했습니다.</p>

      <p style="margin:22px 0 6px;"><img src="assets/images/news/sudabang2-01.jpg" alt="TIEUM AI 수다방 두 번째 시간 — 북카페에 둘러앉아 강의를 듣는 참석자들" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">&ldquo;오늘, 세 가지를 장만합니다.&rdquo;</p>

      <h4>오늘 장만한 세 가지</h4>
      <p style="margin:18px 0 6px;font-weight:700;color:#1a1a2e;">① 흩어진 일정 정리 비서</p>
      <p>가정통신문, 학원 공지, 예약 문자, 단톡방 공지를 사진 한 장으로 올렸습니다. 그러면 AI가 날짜와 할 일만 뽑아 달력처럼 정리해 줍니다. 참석자들은 가방과 휴대폰 속 실제 공지로 바로 실습했습니다.</p>

      <p style="margin:18px 0 6px;font-weight:700;color:#1a1a2e;">② 대신 써주는 비서</p>
      <p>세 번 썼다 지우던 문자 한 통을 AI에게 맡겨 봤습니다. 선생님께 보내는 문자, 모임 공지, 가게 안내 문자가 그 대상이었습니다. 원칙은 <strong>&ldquo;초안은 AI가, 마무리는 내가&rdquo;</strong>였습니다. 받은 초안을 반드시 한 번은 직접 고쳐 보는 것이 이날의 규칙이었습니다.</p>

      <p style="margin:18px 0 6px;font-weight:700;color:#1a1a2e;">③ 나만의 맞춤형 조언자</p>
      <p>이날 실습의 핵심이었습니다. AI는 내 상황을 모르고, 그 상황을 아는 사람은 나입니다. 빈칸 채움형 문장으로 나의 고민과 상황을 넣고, 나에게 맞는 구체적인 방법을 물었습니다. 실명과 연락처는 빼고, 조언은 참고하되 판단은 내가 한다는 원칙도 함께 지켰습니다.</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:24px 0 6px;">
        <img src="assets/images/news/sudabang2-02.jpg" alt="TIEUM AI 수다방 두 번째 시간 — 참석자 화면을 함께 살펴보는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/sudabang2-03.jpg" alt="TIEUM AI 수다방 두 번째 시간 — '오늘 바로 3개 만들어 갑니다' 화면 앞에서 설명하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/sudabang2-04.jpg" alt="TIEUM AI 수다방 두 번째 시간 — 실습 순서를 안내하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">가방과 휴대폰 속 실제 공지로, 그 자리에서 바로 만들어 보았습니다.</p>

      <p>마무리로 각자 결과물을 캡처해 휴대폰 앨범의 <strong>&lsquo;나의 AI&rsquo; 폴더</strong>에 남겼습니다. <strong>&ldquo;배우면, 남아야 합니다.&rdquo;</strong> 티움이 모든 교육에서 지키는 원칙입니다.</p>

      <h4>&ldquo;AI에게 어디까지 맡겨도 될까요?&rdquo; — 깊이 있는 토론</h4>
      <p>질의응답 시간에는 예상보다 훨씬 깊은 이야기가 오갔습니다. 질문은 기능을 넘어 AI 시대의 기준으로 이어졌습니다.</p>
      <ul>
        <li>AI에게 어디까지 허용하고 맡겨야 할까?</li>
        <li>AI에게 일을 시키는 것 자체가 두렵다</li>
        <li>AI에게도 존댓말을 써야 하는 게 아닐까?</li>
      </ul>
      <p>참석자들은 각자의 경험과 생각을 꺼내 놓으며 오랜 시간 토론했습니다. 정답을 하나로 정하기보다, 실습에서 지켰던 원칙들을 다시 짚어 보며 저마다의 기준을 세워 보는 시간이었습니다. 그 원칙은 이렇습니다. 첫 답은 언제나 초안입니다. 조언은 참고하고, 판단은 내가 합니다. 마지막 확인은 언제나 사람의 몫입니다. AI를 어떻게 대할지 묻는 질문은 결국 AI와 어떤 관계를 맺을지에 대한 질문이라는 것을 함께 확인했습니다.</p>

      <p>많은 분들이 &ldquo;유익했다&rdquo;, &ldquo;좋았다&rdquo;는 소감을 남겨 주셨습니다. 함께해 주신 모든 분께 감사드립니다.</p>

      <p style="font-size:13px;color:#718096;">※ 참가자 사진은 개인정보 보호를 위해 얼굴을 가려 게재했습니다.</p>
    `
  },
  {
    id: 'news-aischool-1-review', pin: true, category: 'notice', categoryLabel: '공지',
    title: '[후기] 제1회 TIEUM AI 수다방 — "AI는 동료다"',
    summary: '9월 22일 용인 기흥 북카페에서 첫 AI 수다방을 열었습니다. 두 시간 뒤, 참가자들은 저마다 직접 만든 결과물을 손에 들고 돌아가셨습니다.',
    date: '2026.09.22', author: '티움 사무국', views: 0,
    image: 'assets/images/news/sudabang1-06.jpg',
    content: `
      <h3>첫 AI 수다방, 이렇게 열렸습니다</h3>
      <p>2026년 9월 22일(화) 오전, 용인 기흥 북카페 <strong>꿈꾸는 정원</strong>에서 첫 번째 <strong>TIEUM AI 수다방</strong>을 열었습니다. 컴퓨터를 잘 몰라도 괜찮다는 약속 하나로 모인 자리였습니다.</p>

      <p style="margin:22px 0 6px;"><img src="assets/images/news/sudabang1-06.jpg" alt="TIEUM AI 수다방 — 북카페에 모여 각자 노트북으로 실습하는 참가자들" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">각자 노트북을 펴고, 직접 만들어 보는 두 시간.</p>

      <p>두 시간 동안 이웃들과 마주 앉아 AI가 무엇인지, 우리 일상에서 어떻게 쓸 수 있는지 이야기를 나누었습니다. 그리고 각자 손으로 결과물을 하나씩 만들어 보았습니다. 강의를 듣기만 하는 자리가 아니라, 옆에 앉아 같이 만들어 보는 자리였습니다.</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:24px 0 10px;">
        <img src="assets/images/news/sudabang1-01.jpg" alt="TIEUM AI 수다방 — 화면을 가리키며 설명하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/sudabang1-02.jpg" alt="TIEUM AI 수다방 — 참가자 옆에서 함께 살펴보는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/sudabang1-04.jpg" alt="TIEUM AI 수다방 — 질문에 답하는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:0 0 6px;">
        <img src="assets/images/news/sudabang1-05.jpg" alt="TIEUM AI 수다방 — 휴대폰 화면을 함께 보며 일대일로 도와주는 모습" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
        <img src="assets/images/news/sudabang1-03.jpg" alt="TIEUM AI 수다방 — 북카페 꿈꾸는 정원에 둘러앉은 참가자들" style="width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async">
      </div>
      <p style="margin:0 0 26px;font-size:13px;color:#718096;">막히는 곳은 옆에 앉아 하나씩 함께 풀어 갔습니다.</p>

      <h4>참가자들이 남긴 말</h4>
      <p>마치고 나서 짧은 설문을 부탁드렸습니다. 답해 주신 분들은 모두 오늘 시간이 <strong>&lsquo;매우 도움이 되었다&rsquo;</strong>고 해 주셨습니다. 적어 주신 말을 그대로 옮깁니다.</p>

      <p style="margin:20px 0 8px;font-weight:700;color:#1a1a2e;">오늘 가장 기억에 남는 한 장면은?</p>
      <ul>
        <li>편안한 분위기와 소통</li>
        <li>누구나 됩니다</li>
        <li>AI는 동료다</li>
      </ul>

      <p style="margin:20px 0 8px;font-weight:700;color:#1a1a2e;">오늘 이 시간을 한 문장으로 표현한다면?</p>
      <ul>
        <li>편안하고 유익한 시간이었습니다.</li>
        <li>새 세상의 문 안에 들어왔다</li>
        <li>피하지 않고 함께 가기</li>
      </ul>

      <p style="margin:20px 0 8px;font-weight:700;color:#1a1a2e;">이번 주에 한 가지 해본다면?</p>
      <ul>
        <li>뉴스 클리핑</li>
        <li>안내문 만들기</li>
        <li>받아쓰기 앱 활용하고 하나 더 만들어 보기</li>
      </ul>

      <p>&lsquo;AI는 동료다&rsquo;, &lsquo;누구나 됩니다&rsquo;. 두 시간 전만 해도 AI를 멀게 느끼셨던 분들이 남긴 말입니다. 저희가 바라던 바로 그 자리였습니다.</p>

      <h4>다음 모임</h4>
      <p>AI 수다방은 계속 이어집니다. 참가자들께서 <strong>4주 정규 과정</strong>이 열리면 참여하고 싶다는 뜻을 전해 주셔서, 지금 과정을 준비하고 있습니다.</p>
      <p>다음 모임 안내를 받고 싶으시거나, 저희를 초청해 동네에서 함께 열고 싶으시면 편하게 연락 주세요.</p>

      <div style="background:#f7f9fc;border-left:4px solid #F5A623;border-radius:8px;padding:20px 22px;margin:20px 0;">
        <p style="margin:0;line-height:2;font-size:14.5px;color:#4a5568;">
          <strong style="color:#1a1a2e;">문의</strong> &nbsp;010-6579-0602 (전화 &middot; 문자)<br/>
          <strong style="color:#1a1a2e;">이메일</strong> &nbsp;johnchoi&#64;tieum&#46;org<br/>
          <strong style="color:#1a1a2e;">주최</strong> &nbsp;교육 비영리 사단법인 티움
        </p>
      </div>

      <p style="font-size:13px;color:#718096;">※ 참가자 사진은 개인정보 보호를 위해 얼굴을 가려 게재했습니다.</p>
    `
  },
  {
    id: 'news-aischool-1', pin: false, category: 'notice', categoryLabel: '공지',
    title: '[모집] TIEUM AI 수다방 — AI 어렵지 않습니다. 앱 하나 만들러 오세요',
    summary: '컴퓨터를 몰라도 괜찮습니다. 2시간 뒤 내가 직접 만든 앱 하나가 손에 남습니다. 9월 22일(화) 오전 10시, 용인 기흥 북카페 꿈꾸는 정원에서 무료로 진행합니다.',
    date: '2026.09.18', author: '티움 사무국', views: 0,
    image: 'assets/images/news/ai-sudabang-poster3.jpg',
    content: `
      <h3>배우고 끝이 아닌, 결과물이 남는 동네 모임</h3>
      <p>&ldquo;인공지능 시대, 교육을 통해 세상을 변화시킵니다&rdquo;라는 슬로건대로, 티움이 직접 이웃들을 찾아가는 <strong>AI 수다방</strong>을 시작합니다.</p>
      <p>AI를 다루는 온라인 강의는 많지만, 정작 오프라인에서 편하게 물어볼 자리는 찾기 어려웠습니다. 그래서 발상을 바꾸어, 지역 주민들과 함께 앉아 직접 만들어 보는 자리를 마련했습니다.</p>

      <ul>
        <li><strong>당신도 앱 하나 만들 수 있습니다.</strong> 못 할 것 같아도, 정말 됩니다.</li>
        <li><strong>컴퓨터 몰라도 괜찮습니다.</strong> 하나씩, 차근차근 가르쳐 드립니다.</li>
        <li><strong>2시간 뒤, 내가 직접 만든 앱 하나</strong>가 손에 남습니다.</li>
      </ul>

      <div style="background:#f7f9fc;border-left:4px solid #1B4F8A;border-radius:8px;padding:20px 22px;margin:24px 0;">
        <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:#1B4F8A;letter-spacing:.02em;">TIEUM AI 수다방 &mdash; 동네 엄마아빠들의 AI 수다방</p>
        <p style="margin:0;line-height:2;font-size:14.5px;color:#4a5568;">
          <strong style="color:#1a1a2e;">일시</strong> &nbsp;2026년 9월 22일(화) 오전 10시<br/>
          <strong style="color:#1a1a2e;">장소</strong> &nbsp;북카페 꿈꾸는 정원 (경기 용인시 기흥구 중동 665-28)<br/>
          <strong style="color:#1a1a2e;">주차</strong> &nbsp;무료 주차 (도보 2분)<br/>
          <strong style="color:#1a1a2e;">대상</strong> &nbsp;AI가 궁금한 성인 누구나 &mdash; 컴퓨터를 몰라도 됩니다<br/>
          <strong style="color:#1a1a2e;">참가비</strong> &nbsp;0원<br/>
          <strong style="color:#1a1a2e;">정원</strong> &nbsp;20명 (선착순)<br/>
          <strong style="color:#1a1a2e;">강사</strong> &nbsp;최주안 교육학 박사<br/>
          <strong style="color:#1a1a2e;">주최</strong> &nbsp;교육 비영리 사단법인 티움<br/>
          <strong style="color:#1a1a2e;">문의</strong> &nbsp;010-6579-0602 (전화 &middot; 문자)
        </p>
      </div>

      <p><strong>준비물 &middot; 노트북 또는 태블릿</strong>을 가져오시면 훨씬 편하게 만들어 가실 수 있습니다. 없어도 괜찮습니다 &mdash; 옆에서 함께 만들어 드립니다.</p>

      <p><strong>가져가실 것</strong> &mdash; 내가 만든 앱 1개, 내 상황에 맞춘 AI 사용법, 프롬프트 카드.</p>

      <p><strong>왜 무료일까요?</strong> 사단법인 티움은 교육을 위한 비영리 단체입니다. 수익이 아니라, 교육으로 세상을 바꾸려 합니다.</p>

      <p>신청은 아래 포스터의 <strong>신청 QR</strong>을 스마트폰으로 촬영하시면 됩니다. 전화나 문자로 주셔도 됩니다.</p>

      <p style="margin:24px 0 8px;font-weight:700;color:#1a1a2e;">포스터</p>
      <p style="margin:0;"><img src="assets/images/news/ai-sudabang-poster3.jpg" alt="TIEUM AI 수다방 안내 포스터 — AI 어렵지 않습니다. 앱 하나 만들러 오세요. 9월 22일 화요일 오전 10시, 용인 기흥 북카페 꿈꾸는 정원" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
    `
  },
  {
    id: 'news-l1', pin: false, category: 'edu', categoryLabel: '교육·연구',
    title: '티움 러닝센터 정식 오픈 안내',
    summary: '교수학습법·연구·데이터·TMD 리더십 과정을 온라인으로 수강할 수 있는 티움 러닝센터가 문을 열었습니다.',
    date: '2025.03.01', author: '티움 사무국', views: 312,
    content: `
      <h3>티움 러닝센터 정식 오픈</h3>
      <p>교수학습법·연구·데이터·TMD 리더십 과정을 온라인으로 수강하실 수 있는 티움 러닝센터가 정식 오픈했습니다.</p>
      <ul>
        <li>수강 등록 코드는 티움 담당자에게 문의하세요.</li>
        <li>문의: <strong>johnchoi&#64;tieum&#46;org</strong></li>
      </ul>
      <p><a href="lms.html">러닝센터 바로가기 →</a></p>
    `
  }
];

/* ════════════════════════════════════════════════════════════
   실효 소식(Effective News) = NEWS_POSTS + 게시판 변경분 합산
   ────────────────────────────────────────────────────────────
   news.html 게시판에서 글을 추가·삭제·수정하면 그 변경분이
   Cloudflare Worker(KV)에 저장됩니다. 이 함수가 그 변경분을
   NEWS_POSTS(시드)에 합산해 Promise<배열>로 돌려주므로,
   메인 페이지 '티움 최신 소식'에도 게시판 변동이 자동 반영됩니다.
   Worker 미설정·오프라인·오류 시 NEWS_POSTS 원본으로 폴백합니다.
   (병합 규칙은 board.js 의 getAllPosts() 와 동일)

   필요한 전역값:
     window.BOARD_API_URL      (board-drive-config.js 에서 설정)
     window.BOARD_STORAGE_KEY  (기본값 'tieum_news')
   ════════════════════════════════════════════════════════════ */
window.getEffectiveNewsPosts = function () {
  var seed = (window.NEWS_POSTS || []).slice();
  var api  = (window.BOARD_API_URL || '').replace(/\/$/, '');
  var key  = window.BOARD_STORAGE_KEY || 'tieum_news';
  if (!api || typeof fetch !== 'function') return Promise.resolve(seed);

  var ctrl  = (typeof AbortController === 'function') ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4000) : null;
  var done  = function () { if (timer) { clearTimeout(timer); timer = null; } };

  return fetch(api + '/board/' + encodeURIComponent(key), {
      cache: 'no-store', signal: ctrl ? ctrl.signal : undefined
    })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      done();
      if (!d || typeof d !== 'object') return seed;
      var edit = d.edit || {};
      var add  = Array.isArray(d.add) ? d.add : [];
      var del  = new Set((Array.isArray(d.del) ? d.del : []).map(String));
      var apply = function (p) {
        return edit[String(p.id)] ? Object.assign({}, p, edit[String(p.id)]) : p;
      };
      var base  = seed.filter(function (p) { return !del.has(String(p.id)); }).map(apply);
      var extra = add.filter(function (p) { return !del.has(String(p.id)); }).map(apply);
      return extra.concat(base);   // 게시판과 동일: 추가글 먼저, 그다음 시드글
    })
    .catch(function () { done(); return seed; });
};

/* ────────────────────────────────────────────────────────────
   보안 헬퍼 — 게시글은 누구나(관리자 비밀번호 보유 시) 등록 가능하고
   제목·요약이 메인/게시판에 innerHTML로 렌더되므로, 출력 시 항상 escape한다.
   ──────────────────────────────────────────────────────────── */
window.escHtml = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};

/* 텍스트로 새어 들어온 HTML 태그 조각 제거.
   외부 API에서 넘어온 제목에 <b>…</b> 같은 마크업이 섞이면 화면에 태그가
   글자 그대로 보인다. 제목·요약은 평문이어야 하므로 원시/이스케이프 모두 지운다. */
window.stripStrayTags = (function () {
  var TAGS = 'b|i|u|em|strong|span|small|font|mark|sub|sup|br|p|div';
  var RE = new RegExp('(?:&lt;|<)\\s*/?\\s*(?:' + TAGS + ')\\b[^<>&]{0,80}?(?:&gt;|>)', 'gi');
  return function (s) {
    return String(s == null ? '' : s).replace(RE, '').replace(/\s{2,}/g, ' ').trim();
  };
})();

/* 글 요약 — summary 우선, 없으면 content에서 텍스트만 안전 추출.
   DOMParser는 스크립트 실행·리소스 로드를 하지 않아 onerror 류 XSS가 발생하지 않는다.
   반환값은 평문이며, 호출부에서 다시 escHtml로 감싸 출력한다. */
window.newsExcerpt = function (p, n) {
  n = n || 90;
  if (p && p.summary) {
    var s = window.stripStrayTags(String(p.summary)).replace(/\s+/g, ' ');
    return s.length > n ? s.slice(0, n) + '…' : s;
  }
  if (!p || !p.content) return '';
  var text = '';
  try {
    var doc = new DOMParser().parseFromString(String(p.content), 'text/html');
    text = (doc.body.textContent || '').trim().replace(/\s+/g, ' ');
  } catch (e) {
    text = String(p.content).replace(/<[^>]*>/g, '').trim().replace(/\s+/g, ' ');
  }
  text = window.stripStrayTags(text);   // 본문에 태그가 글자로 있던 경우까지 정리
  return text.length > n ? text.slice(0, n) + '…' : text;
};
