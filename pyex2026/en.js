/* PYEX 2026 page — Korean/English switch.
   Keys are each block's Korean innerHTML (whitespace collapsed).
   Shares the site-wide choice (localStorage 'tieum-lang') with the main site's 한국어 | English buttons. */
(function () {
  var EN = {
    "소개": "About",
    "아카데미": "Academy",
    "아웃리치": "Outreach",
    "러닝센터": "Learning Center",
    "소식": "News",
    "뉴스레터": "Newsletter",
    "후원": "Support",
    "후원하기": "Donate",

    "국제 교육협력 · 2026년 11월 22~26일 개최": "International Education Cooperation · Held November 22–26, 2026",
    "국경을 넘는 청년,<br><em>AI로 함께 문제를 풉니다</em>": "Youth across borders,<br><em>solving problems together with AI</em>",
    "아시아·아프리카 8개국의 대학·기관 대표들이 서울에 모여, AI 시대에 청년들이 국경을 넘어 함께 배우고 지역의 문제를 푸는 길을 함께 설계했습니다. 그 약속은 <strong>‘국경 없는 청년 AI 교육에 관한 서울 공동선언’</strong>으로 이어졌습니다.":
      "Representatives of universities and institutions from eight countries across Asia and Africa gathered in Seoul to design, together, how young people can learn across borders and solve local problems in the age of AI. That commitment became the <strong>Seoul Joint Declaration on Borderless Youth AI Education</strong>.",
    "<b>11. 22.~26.</b> 서울": "<b>Nov 22–26</b> · Seoul",
    "중앙대학교 서울 서밋 · 국회의원회관 포럼": "Seoul Summit at Chung-Ang University · Forum at the National Assembly",
    "<b>8개국</b> 대학·기관 참가": "Universities and institutions from <b>8 countries</b>",
    "언론 보도 보기": "Press Coverage",
    "주최 <b>태평양아시아협회(PAS)</b> &nbsp;·&nbsp; 주관 <b>사단법인 티움</b> &nbsp;·&nbsp; 파트너 <b>중앙대학교 AI교육원</b>":
      "Hosted by <b>Pacific Asia Society (PAS)</b> &nbsp;·&nbsp; Organized by <b>TIEUM</b> &nbsp;·&nbsp; Partner <b>Chung-Ang University AI Education Institute</b>",

    "8개국": "8",
    "참가 국가": "Participating countries",
    "3일": "3 days",
    "만찬 · 서밋 · 국회 포럼": "Dinner · Summit · Assembly forum",
    "4갈래": "4 paths",
    "함께 설계한 협력의 길": "of cooperation, designed together",
    "1개": "1",
    "서울 공동선언": "Seoul Joint Declaration",

    "AI는 다리가 될 수도, 벽이 될 수도 있습니다": "AI can be a bridge — or a wall",
    "PYEX(Pacific Youth Exchange)는 태평양아시아협회가 이어 온 국제 청년 교류를 AI 시대에 맞게 다시 묻는 국제포럼입니다. 2026년에는 사단법인 티움이 주관을 맡아 ‘Youth Without Borders — AI와 국제교류의 미래’를 주제로 열었습니다.":
      "PYEX (Pacific Youth Exchange) is an international forum that rethinks, for the age of AI, the international youth exchange the Pacific Asia Society has carried on for years. In 2026 TIEUM organized the forum under the theme “Youth Without Borders — AI and the Future of International Exchange.”",
    "AI는 청년들 사이에 다리를 놓을 수도, 새로운 벽을 세울 수도 있습니다. 위협과 기회를 가르는 것은 기술이 아니라 교육입니다. 그래서 이번 포럼은 완성된 계획을 발표하는 자리가 아니라, 참가국과 함께 협력 모델을 설계하는 자리로 꾸렸습니다.":
      "AI can build bridges between young people, or it can raise new walls. What separates threat from opportunity is not technology but education. So rather than announcing a finished plan, the forum was set up as a place to design a cooperation model together with the participating countries.",
    "나라마다 문제는 달랐지만 바람은 같았습니다. 학생들은 AI를 ‘배워야 할 과목’만이 아니라 자기 지역의 문제를 푸는 ‘도구’로 원했고, 자기 언어와 문화가 AI 시대에 설 자리를 잃지 않기를 바랐습니다.":
      "Each country faced different problems, but the hope was the same. Students wanted AI not only as a “subject to learn” but as a “tool” to solve problems in their own communities — and they hoped their languages and cultures would not lose their place in the age of AI.",
    "행사명": "Event",
    "PYEX 2026 국제포럼<small>Youth Without Borders: AI와 국제교류의 미래</small>": "PYEX 2026 International Forum<small>Youth Without Borders: AI and the Future of International Exchange</small>",
    "기간": "Dates",
    "2026년 11월 22일(일) ~ 26일(목)<small>티움 주관 일정: 22일 만찬 · 23일 서울 서밋 · 24일 국회 포럼</small>": "Sun, Nov 22 – Thu, Nov 26, 2026<small>Organized by TIEUM: Nov 22 dinner · Nov 23 Seoul Summit · Nov 24 National Assembly forum</small>",
    "장소": "Venues",
    "중앙대학교 대학원회의실(서울 서밋)<small>국회의원회관 제3세미나실(국제포럼)</small>": "Graduate School Conference Room, Chung-Ang University (Seoul Summit)<small>Seminar Room 3, National Assembly Members’ Office Building (International Forum)</small>",
    "주최·주관": "Host · Organizer",
    "태평양아시아협회(PAS) · 사단법인 티움": "Pacific Asia Society (PAS) · TIEUM",
    "함께한 곳": "With",
    "중앙대학교 AI교육원(파트너) · 태재대학교<small>행사 운영 시넥스(SYNNEX)</small>": "Chung-Ang University AI Education Institute (partner) · Taejae University<small>Event operations by SYNNEX</small>",
    "참가": "Countries",
    "에티오피아 · 인도네시아 · 카자흐스탄 · 라오스 · 베트남 · 네팔 · 튀르키예 · 한국": "Ethiopia · Indonesia · Kazakhstan · Laos · Vietnam · Nepal · Türkiye · Korea",

    "사흘 동안의 여정": "Three days together",
    "만찬에서 얼굴을 익히고, 대학에서 함께 설계하고, 국회에서 그 결과를 함께 선언했습니다.": "We got to know one another over dinner, designed together at a university, and declared the results together at the National Assembly.",
    "11월 22일(일) 저녁": "Sun, Nov 22 · Evening",
    "각국 대표단 환영 만찬": "Welcome dinner for the delegations",
    "광화문": "Gwanghwamun, Seoul",
    "각국 대표들과 인사를 나누고 서로의 교육 현장과 청년들의 이야기를 나눴습니다. 다음 날 함께 설계할 협력에 앞서 마음을 여는 자리였습니다.":
      "We greeted the delegations and shared stories of our classrooms and our young people — a time to open our hearts before designing cooperation together the next day.",
    "11월 23일(월) 오전 · 오후": "Mon, Nov 23 · Morning & Afternoon",
    "태재대학교 방문과<br>중앙대학교 공동설계 서밋": "Visit to Taejae University and<br>the Co-Design Summit at Chung-Ang University",
    "태재대학교 · 중앙대학교 대학원회의실": "Taejae University · Graduate School Conference Room, Chung-Ang University",
    "오전에는 티움이 주선한 일정으로 태재대학교를 방문해 AI를 활용한 혁신 교육 사례를 들었습니다. 오후 서울 서밋은 박세현 중앙대학교 총장의 환영사로 문을 열었습니다.":
      "In the morning, on a visit arranged by TIEUM, the delegations heard about innovative AI-powered education at Taejae University. The afternoon Seoul Summit opened with a welcome address by Chung-Ang University President Park Sehyun.",
    "고봉익 이사장 비전 스피치 「AI 시대의 위협과 기회」": "Vision speech by TIEUM Chairman Ko Bong-ik: “Threats and Opportunities in the Age of AI”",
    "최주안 사무국장 ‘PYEX Youth AI Alliance’ 제안": "Proposal of the “PYEX Youth AI Alliance” by Executive Director Dr. Juan Choi",
    "7개국 기관의 국가별 발표와 세 가지 질문의 공동설계 라운드": "Country presentations from seven nations and a co-design round built on three questions",
    "모든 참가 기관의 서울 공동선언 서명": "Every participating institution signed the Seoul Joint Declaration",
    "11월 24일(화) 오후": "Tue, Nov 24 · Afternoon",
    "국회 국제포럼 — 결과 공유와<br>서울 공동선언 낭독": "International Forum at the National Assembly —<br>sharing results and reading the Seoul Joint Declaration",
    "국회의원회관 제3세미나실": "Seminar Room 3, National Assembly Members’ Office Building",
    "김범수 태평양아시아협회 회장이 좌장을 맡았습니다. 고봉익 이사장이 전날 공동설계 회의의 결과와 협력의 네 갈래 길을 발표했고, 이재성 중앙대학교 AI대학원·AI교육원 원장이 화답 발언으로 힘을 보탰습니다.":
      "Kim Beom-soo, President of the Pacific Asia Society, chaired the forum. Chairman Ko Bong-ik presented the results of the previous day’s co-design session and the four paths of cooperation, and Lee Jaesung, Dean of the Graduate School of AI and Director of the AI Education Institute at Chung-Ang University, offered a response.",
    "네팔과 에티오피아 대표의 사례 발표에 이어, 참가자들이 함께 공동선언문을 낭독했습니다.": "After case presentations from the Nepali and Ethiopian delegates, participants read the Joint Declaration aloud together.",

    "AI 전문가 몇 명이 아니라,<br>AI로 자기 지역의 문제를 푸는 청년을 함께": "Not a handful of AI experts —<br>young people who solve local problems with AI",
    "서밋의 공동설계 라운드는 세 가지 질문으로 진행했습니다. AI로 가장 풀고 싶은 우리 지역의 문제는 무엇인가? 한국과 함께 가장 먼저 해 보고 싶은 것은 무엇인가? 이 협력을 이어 가려면 무엇이 필요한가? 그 답을 모아 협력의 네 갈래 길을 정리했습니다.":
      "The summit’s co-design round asked three questions. Which local problem do we most want to solve with AI? What would we most like to try first together with Korea? What will it take to keep this cooperation going? From the answers came four paths of cooperation.",
    "함께 배웁니다": "Learn together",
    "온라인 공동 과정을 열고, 수료한 학생에게 공동 수료증과 디지털 배지를 드립니다. 학점 인정은 각 대학이 스스로 정합니다.":
      "We open joint online courses and award a joint certificate and digital badge to students who complete them. Each university decides for itself whether to grant credit.",
    "함께 해결합니다": "Solve together",
    "한국 청년과 현지 학생이 한 팀이 되어 현지가 정한 문제를 AI로 풉니다. 결과물은 현지에서 실제로 쓰이는 도구여야 합니다.":
      "Korean youth and local students form one team to tackle, with AI, a problem the local community has chosen. The result must be a tool that is actually used there.",
    "함께 연결됩니다": "Connect together",
    "배운 청년이 ‘AI 서포터즈’가 되어 다음 청년을 가르치고, 해마다 포럼에서 다시 만납니다.": "Those who learn become “AI Supporters” who teach the next group, and we meet again at the forum every year.",
    "함께 남깁니다": "Preserve together",
    "각국의 언어와 문화 자료를 AI에 담되, 그 데이터는 언제나 그 나라와 그 공동체의 것입니다.": "We bring each country’s language and cultural resources into AI — and that data always belongs to that country and that community.",
    "“오늘 발표할 공동선언은 양해각서가 아닙니다. 참가자 모두가 이 길을 함께 설계하겠다는 약속입니다.”":
      "“The Joint Declaration we present today is not an MOU. It is a promise from every participant to design this path together.”",
    "고봉익 사단법인 티움 이사장 · 11월 24일 국회 포럼에서": "Ko Bong-ik, Chairman of TIEUM · at the National Assembly forum, Nov 24",
    "네 길의 원칙은 ‘부담 없는 시작’입니다. 첫 단계는 비용도 법적 의무도 없으며, 각 기관이 할 수 있는 만큼부터 시작해 신뢰가 쌓이는 만큼 깊어집니다.":
      "The principle behind all four paths is a “no-burden start.” The first stage carries no cost and no legal obligation: each institution begins with what it can do, and the partnership deepens as trust grows.",

    "서울 공동선언에 함께한 기관": "Institutions that joined the Seoul Joint Declaration",
    "서명문 기준": "As listed on the signed declaration",
    "ETHIOPIA 에티오피아": "ETHIOPIA",
    "하람베대학교": "Harambee University",
    "INDONESIA 인도네시아": "INDONESIA",
    "인도네시아국립대학교(UI) · 가자마다대학교(UGM)": "Universitas Indonesia (UI) · Universitas Gadjah Mada (UGM)",
    "KAZAKHSTAN 카자흐스탄": "KAZAKHSTAN",
    "투란대학교 · 둘라티대학교": "Turan University · Dulaty University",
    "LAOS 라오스": "LAOS",
    "수파누봉대학교": "Souphanouvong University",
    "VIETNAM 베트남": "VIETNAM",
    "동나이기술대학교(DNTU)": "Dong Nai Technology University (DNTU)",
    "NEPAL 네팔": "NEPAL",
    "네팔기자연맹(FNJ)": "Federation of Nepali Journalists (FNJ)",
    "TÜRKIYE 튀르키예": "TÜRKIYE",
    "Global Big Dream School · 소망의 탑 센터": "Global Big Dream School · Tower of Hope Center",
    "KOREA 한국": "KOREA",
    "남서울대학교 · 중앙대학교 AI교육원(파트너)": "Namseoul University · Chung-Ang University AI Education Institute (partner)",
    "HOST 주최·주관": "HOST · ORGANIZER",

    "현장 사진": "Photos",
    "사진을 누르면 크게 볼 수 있습니다.": "Click a photo to enlarge it.",

    "언론 보도": "Press coverage",
    "PYEX 2026은 국내 언론과 참가국 언론, 참가 대학의 공식 채널을 통해 소개되었습니다. 제목을 누르면 원문으로 이동합니다.":
      "PYEX 2026 was covered by Korean media, media in participating countries, and the official channels of participating universities. Click a headline to read the original (headlines are shown in their original language).",
    "국내 보도 <small>대학 소식 포함 4건</small>": "Korean media <small>4 items, including university news</small>",
    "대학 소식": "University news",
    "국내": "Korea",
    "중앙대학교 CAU NEWS": "Chung-Ang University CAU NEWS",
    "데일리굿뉴스": "Daily Good News",
    "동아경제신문": "Donga Economy News",
    "M이코노미뉴스": "M Economy News",
    "원문 ↗": "Read ↗",
    "해외 보도 <small>네팔 7건</small>": "International media <small>7 items from Nepal</small>",
    "네팔 · 영문": "Nepal · English",
    "네팔 · 네팔어": "Nepal · Nepali",
    "기후 회복력에 AI를 쓰기 위한 네팔–한국 협력 구상 (네팔어판)": "Nepal–South Korea collaborative initiative to use AI in climate resilience (Nepali edition)",
    "PYEX 서울 서밋: AI를 통한 청년 역량 강화와 기후 회복력 강조 (네팔어)": "PYEX Seoul Summit: emphasis on youth empowerment and climate resilience through AI (in Nepali)",
    "참가 대학 공식 채널": "Official channels of participating universities",
    "에티오피아 · 오로모어": "Ethiopia · Afaan Oromo",
    "하람베대학교, PYEX 2026 서울 공동선언 참여 소식": "Harambee University announces its signing of the PYEX 2026 Seoul Joint Declaration",
    "Harambee University 공식 채널": "Harambee University official channel",

    "NEXT STEP · 2027년 1월부터": "NEXT STEP · From January 2027",
    "선언에서 끝나지 않도록,<br>함께 다듬어 갑니다": "So it does not end with a declaration,<br>we will refine it together",
    "참가 기관들은 2027년 1월부터 석 달 동안 매달 한 번 온라인으로 모여 PYEX Youth AI Alliance 협력 모델을 함께 다듬고, 그 결과를 2027년 연례 포럼에서 나눌 예정입니다.":
      "From January 2027, the participating institutions will meet online once a month for three months to refine the PYEX Youth AI Alliance cooperation model, and will share the results at the 2027 annual forum.",
    "티움은 레바논, 폴란드, 네팔의 교육 현장에서 청년들과 함께해 온 AI 교육봉사 경험을 바탕으로 사무국과 교육 운영을 맡습니다.":
      "Drawing on its experience of AI education volunteering with young people in Lebanon, Poland and Nepal, TIEUM will serve as the secretariat and run the educational programs.",
    "전체 후기 읽기 →": "Read the full story (Korean) →",
    "협력·후원 문의": "Partnership & Support Inquiries",
    "PYEX 2026 국제포럼은 태평양아시아협회(PAS)가 주최하고 사단법인 티움이 주관했습니다.<br> © 2026 사단법인 티움(TIEUM) · 고유번호 454-82-00464 · 서울특별시 서초구 효령로 57길 3 · <a href=\"../index.html\">티움 홈으로</a> · <a href=\"../privacy.html\">개인정보 처리방침</a>":
      "The PYEX 2026 International Forum was hosted by the Pacific Asia Society (PAS) and organized by TIEUM.<br> © 2026 TIEUM · Nonprofit ID 454-82-00464 · 3 Hyoryeong-ro 57-gil, Seocho-gu, Seoul · <a href=\"../index.html\">TIEUM Home</a> · <a href=\"../privacy.html\">Privacy Policy</a>"
  };

  var CAP_EN = [
    'Welcome dinner with the delegations (Nov 22)',
    'With the Indonesian delegation in Gwanghwamun after dinner',
    'Launch of the PYEX 2026 co-design group — Seoul Summit at Chung-Ang University (Nov 23)',
    'Opening of the Seoul Summit — Graduate School Conference Room, Chung-Ang University',
    'Welcome address by Chung-Ang University President Park Sehyun',
    'Vision speech by Chairman Ko Bong-ik: “Threats and Opportunities in the Age of AI”',
    'Executive Director Dr. Juan Choi proposes the PYEX Youth AI Alliance',
    'Country presentation — Harambee University, Ethiopia',
    'Country presentation — Nepal',
    'Country presentation — Vice Dean Suray Agung Nugroho, Universitas Gadjah Mada',
    'The co-design round, built on three questions',
    'Delegations signing the Seoul Joint Declaration',
    'Agreeing on the declaration',
    'Group photo with participating institutions',
    'National Assembly forum — presenting the co-design results (Nov 24)',
    'Response by Lee Jaesung, Chung-Ang University Graduate School of AI & AI Education Institute',
    'The Ethiopian delegation with the signed Joint Declaration',
    'Delegates holding the signed Joint Declaration'
  ];

  var TITLE = {
    ko: document.title,
    en: 'PYEX 2026 International Forum — Youth Without Borders | TIEUM'
  };
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var HANGUL = /[가-힣]/;
  var store = [];

  function blocks() {
    var out = [];
    document.querySelectorAll('body *').forEach(function (el) {
      if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      if (el.closest('.px-gal') || el.closest('#pxLb') || el.closest('.lang-switcher')) return;
      var own = Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && HANGUL.test(n.nodeValue); });
      if (!own) return;
      var p = el.parentElement;
      while (p && p !== document.body) {
        if (Array.prototype.some.call(p.childNodes, function (n) { return n.nodeType === 3 && HANGUL.test(n.nodeValue); })) return;
        p = p.parentElement;
      }
      out.push(el);
    });
    return out;
  }

  function apply(lang) {
    if (lang === 'en') {
      if (!store.length) {
        blocks().forEach(function (el) {
          var k = norm(el.innerHTML);
          if (Object.prototype.hasOwnProperty.call(EN, k)) { store.push([el, el.innerHTML]); el.innerHTML = EN[k]; }
        });
      }
    } else {
      store.forEach(function (s) { s[0].innerHTML = s[1]; });
      store = [];
    }
    document.documentElement.lang = lang;
    document.title = TITLE[lang];
    window.PX_CAPTIONS_LANG = lang;
    document.querySelectorAll('.px-gal button').forEach(function (b, i) {
      var img = b.querySelector('img');
      if (!img.dataset.ko) img.dataset.ko = img.alt;
      img.alt = lang === 'en' ? CAP_EN[i] : img.dataset.ko;
      b.setAttribute('aria-label', img.alt);
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('lang-btn-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  window.PX_CAP_EN = CAP_EN;
  window.setLang = function (lang) {
    try { localStorage.setItem('tieum-lang', lang); } catch (e) {}
    apply(lang);
  };
  var start = 'ko';
  try { start = localStorage.getItem('tieum-lang') || 'ko'; } catch (e) {}
  if (start === 'en') apply('en'); else apply('ko');
})();
