/* ====================================================
   티움 공용 머리말·꼬리말 — 모든 페이지의
     ① 상단 가로 메뉴(로고·소개·아카데미…·후원하기·언어 버튼)
     ② 펼침 메뉴(메가 메뉴)
     ③ 맨 아래 푸터 + 이메일무단수집거부 안내 창
   의 원본은 이 파일 하나입니다.

   · 항목을 더하거나 빼거나 이름을 바꾸려면 아래 TOP_NAV / MENU / FOOTER 만 고칩니다.
     (각 페이지 HTML 에는 빈 자리 <nav id="siteNav">, <div id="megaPanel">,
      <footer id="footer"> 만 있고, 내용은 여기서 채웁니다.)
   · 고친 뒤에는 각 페이지의 site-menu.js?v= 숫자를 하나 올려야
     방문자 브라우저가 새 내용을 바로 받아 옵니다.
   · 한 줄 = [주소, 한국어 이름, 영어 이름, (선택) 딱지]
     딱지 { ko, en, until:'YYYY-MM-DD' } 는 until 날짜(한국 시간)까지만 보이고
     다음 날부터 저절로 사라집니다.
   · 주소는 사이트 맨 위 폴더 기준으로 적습니다. 메인 화면에서는
     'index.html#about' 이 자동으로 '#about'(같은 화면 안 이동)으로 바뀝니다.
   ==================================================== */
(function () {
  'use strict';

  /* ── ⓪ 가입 경로 기억 (SNS 전략용) ─────────────────
     ?src=shorts · ?utm_source=instagram 로 들어오면 그 값을, 없으면 들어온 사이트(유튜브·인스타 등)를
     30일간 기억했다가 멤버십·러닝센터 가입 때 시트 '출처' 칸에 "membership · shorts"처럼 붙여 보낸다.
     주소에 src 가 있으면 늘 새 값으로 바꾸고, 들어온 사이트만 알 때는 처음 값을 유지한다. */
  var PATH_KEY = 'tieum-join-path', PATH_DAYS = 30;
  function cleanPath(v) {
    return String(v || '').toLowerCase().replace(/[^a-z0-9가-힣._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
  }
  function refName(ref) {
    var h = ''; try { h = new URL(ref).hostname.replace(/^www\.|^m\./, ''); } catch (e) { return ''; }
    if (!h || /(^|\.)tieum\.org$|^localhost$|^127\./.test(h)) return '';
    var map = [[/youtube\.com$|youtu\.be$/, 'youtube'], [/instagram\.com$/, 'instagram'], [/facebook\.com$|fb\.com$|fb\.me$/, 'facebook'],
      [/threads\.(net|com)$/, 'threads'], [/blog\.naver\.com$/, 'naver-blog'], [/naver\.com$/, 'naver'], [/kakao\.com$|kakaocdn/, 'kakao'],
      [/linkedin\.com$|lnkd\.in$/, 'linkedin'], [/t\.co$|twitter\.com$|x\.com$/, 'x'], [/tiktok\.com$/, 'tiktok'],
      [/google\./, 'google'], [/daum\.net$/, 'daum'], [/talentium\.co\.kr$/, 'talentium']];
    for (var i = 0; i < map.length; i++) if (map[i][0].test(h)) return map[i][1];
    return cleanPath(h);
  }
  try {
    var qs = new URLSearchParams(location.search);
    var given = cleanPath(qs.get('src') || qs.get('utm_source'));
    var saved = JSON.parse(localStorage.getItem(PATH_KEY) || 'null');
    if (saved && Date.now() - saved.t > PATH_DAYS * 864e5) saved = null;
    if (given) localStorage.setItem(PATH_KEY, JSON.stringify({ p: given, t: Date.now() }));
    else if (!saved) { var r = refName(document.referrer); if (r) localStorage.setItem(PATH_KEY, JSON.stringify({ p: r, t: Date.now() })); }
  } catch (e) {}
  function joinPath() {
    try { var o = JSON.parse(localStorage.getItem(PATH_KEY) || 'null'); return o && Date.now() - o.t <= PATH_DAYS * 864e5 ? o.p : ''; }
    catch (e) { return ''; }
  }
  /* 가입 출처에 경로 붙이기: withPath('membership') → 'membership · shorts' */
  function withPath(source) { var p = joinPath(); return p ? source + ' · ' + p : source; }

  /* ── ① 상단 가로 메뉴 ──────────────────────────────
     pages: 이 항목을 '지금 보는 곳'으로 굵게 표시할 페이지 파일 이름들 */
  var TOP_NAV = [
    ['index.html#about',    '소개',     'About',           ['about.html']],
    ['index.html#academy',  '아카데미', 'Academy',         ['future-academy.html', 'future-makers.html', 'teaching.html', 'research.html']],
    ['index.html#outreach', '아웃리치', 'Outreach',        []],
    ['lms.html',            '러닝센터', 'Learning Center', ['lms.html', 'lms-pbl.html', 'lms-workspace.html']],
    ['news.html',           '소식',     'News',            ['news.html']],
    ['newsletter.html',     '뉴스레터', 'Newsletter',      ['newsletter.html', 'weekly.html']],
    ['index.html#support',  '후원',     'Support',         []]
  ];

  /* ── ② 펼침 메뉴 ─────────────────────────────────── */
  var MENU = [
    [{ ko: '소개', en: 'About', links: [
      ['index.html#about',    '티움이란',        'About TIEUM'],
      ['index.html#vision',   '비전 & 미션',     'Vision & Mission'],
      ['index.html#greeting', '이사장 인사말',   "Chairman's Message"],
      ['index.html#team',     '함께하는 사람들', 'Our Team'],
      ['index.html#history',  '연혁',            'History'],
      ['index.html#partners', '함께하는 곳',     'Partners'],
      ['index.html#location', '찾아오시는 길',   'Location']
    ] }],
    [{ ko: '아카데미', en: 'Academy', links: [
      ['index.html#academy',        '프로그램 소개',      'Programs'],
      ['index.html#future-makers',  'TFM Academy',        'TFM Academy'],
      ['index.html#future-academy', '미래아카데미 2기',   'Future Academy, 2nd Cohort',
        { ko: '모집', en: 'Open', until: '2026-12-28' }],   /* 접수 마감일 */
      /* STAR 오픈 특강 — 2026-12-10 잠정 연기로 메뉴에서 가림. 다시 열 때 아래 두 줄 앞의 // 를 지우기
      // ['star/',                     'STAR 오픈 특강',     'STAR Open Lecture',
      //   { ko: '모집', en: 'Open', until: '2026-12-11' }],
      */
      ['pyex2026/',                 'PYEX 2026 국제포럼', 'PYEX 2026 International Forum'],
      ['teaching.html',             '교수학습법',         'Teaching Methods'],
      ['research.html',             '연구 Data',          'Research Data'],
      ['research.html#papers',      '티움 학술 연구',     'TIEUM Research Papers']
    ] }],
    [{ ko: '아웃리치', en: 'Outreach', links: [
      ['index.html#outreach',          '비전캠프',        'Vision Camp'],
      ['index.html#outreach-programs', '국내외 아웃리치', 'Domestic & Global Outreach']
    ] }],
    [{ ko: '러닝센터', en: 'Learning Center', links: [
      ['lms.html',           '러닝센터 홈',  'Learning Center Home'],
      ['lms-pbl.html',       'PBL 프로그램', 'PBL Programs'],
      ['lms-workspace.html', '워크스페이스', 'Workspace']
    ] }],
    /* 소식 게시판의 분류 탭(전체·교육·연구·공지)과 같은 이름·같은 순서 */
    [{ ko: '소식', en: 'News', links: [
      ['news.html',            '전체 소식',      'All News'],
      ['news.html?cat=edu',    '교육·연구 소식', 'Education & Research'],
      ['news.html?cat=notice', '공지',           'Notices']
    ] }],
    [{ ko: '뉴스레터', en: 'Newsletter', links: [
      ['newsletter.html', '뉴스레터 전체 보기', 'View All Newsletters'],
      ['weekly.html',     '티움 위클리',        'TIEUM Weekly']
    ] },
    { ko: '후원', en: 'Support', links: [
      ['index.html#support', '정기 후원',   'Regular Donation'],
      ['index.html#support', '일시 후원',   'One-time Donation'],
      ['index.html#contact', '파트너 문의', 'Partner Inquiry']
    ] }]
  ];

  /* ── ③ 푸터 ──────────────────────────────────────── */
  var FOOTER = {
    tagline: ['인공지능 시대의 교육 혁신', 'Educational Innovation in the Age of AI'],
    desc: ['사단법인 티움은 AI 기술과 인류의 보편적 가치를 연결하여 다음 세대를 세우는 비영리 교육 기관입니다.',
           'TIEUM is a nonprofit educational organization that connects AI technology with universal human values to empower the next generation.'],
    social: [
      ['https://www.youtube.com/@%EC%82%AC%ED%8B%B0%EC%9B%80TIEUM', '유튜브', 'YouTube', 'youtube'],
      ['https://www.instagram.com/tieum_official/',              '인스타그램', 'Instagram', 'instagram'],
      ['https://blog.naver.com/tieum0421',                       '네이버 블로그', 'Naver Blog', 'naver']
    ],
    columns: [
      { ko: '소개', en: 'About', links: [
        ['index.html#about',    '티움이란',        'About TIEUM'],
        ['index.html#vision',   '비전 & 미션',     'Vision & Mission'],
        ['index.html#greeting', '이사장 인사말',   "Chairman's Message"],
        ['index.html#team',     '함께하는 사람들', 'Our Team'],
        ['index.html#history',  '연혁',            'History'],
        ['index.html#location', '찾아오시는 길',   'Location']
      ] },
      { ko: '프로그램', en: 'Programs', links: [
        ['index.html#future-makers',  'TFM Academy',    'TFM Academy'],
        ['index.html#future-academy', '미래아카데미',   'Future Academy'],
        ['teaching.html',             '교수학습법',     'Teaching Methods'],
        ['research.html',             '연구 & 데이터',  'Research & Data'],
        ['lms.html',                  '러닝센터',       'Learning Center'],
        ['index.html#outreach',       '글로벌 아웃리치', 'Global Outreach']
      ] },
      { ko: '소식 & 참여', en: 'News & Get Involved', links: [
        ['news.html',          '모든 소식',  'All News'],
        ['newsletter.html',    '뉴스레터',   'Newsletter'],
        ['index.html#support', '후원하기',   'Donate'],
        ['index.html#contact', '파트너십',   'Partnership'],
        ['index.html#contact', '문의하기',   'Contact Us']
      ] }
    ],
    copy: ['© 2026 사단법인 티움(TIEUM). All rights reserved.', '© 2026 TIEUM Nonprofit Foundation. All rights reserved.'],
    reg:  ['고유번호: 454-82-00464 | 서울특별시 서초구 효령로 57길 3', 'Registration No.: 454-82-00464 | 57-3 Hyoryeong-ro, Seocho-gu, Seoul'],
    legal: [
      ['terms.html',     '이용약관',          'Terms of Use'],
      ['privacy.html',   '개인정보 처리방침', 'Privacy Policy'],
      ['copyright.html', '저작권 보호 정책',  'Copyright Policy']
    ],
    emailRefusal: ['이메일무단수집거부', 'Email Collection Refusal'],
    /* 공익위반사항 제보처 — 기관 이름이라 영어 화면에서도 그대로 둔다 */
    reportLabel: ['공익위반사항 제보 (법인세법 시행령 제39조) : ', 'Report public-interest violations (Corporate Tax Act Enforcement Decree, Art. 39): '],
    report: [
      ['https://www.acrc.go.kr', '국민권익위원회', 'Anti-Corruption & Civil Rights Commission', '국민권익위원회 (새 창)'],
      ['https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=13386&cntntsId=109155', '국세청', 'National Tax Service', '국세청 탈세제보 (새 창)'],
      ['https://www.sciencecenter.go.kr', '국립과천과학관', 'Gwacheon National Science Museum', '국립과천과학관 (새 창)']
    ]
  };

  var SVG = {
    "youtube": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M23.5 6.2a3.01 3.01 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3.01 3.01 0 00.5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3.01 3.01 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3.01 3.01 0 002.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.75 15.5V8.5l6.25 3.5-6.25 3.5z\"/></svg>",
    "instagram": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8 0 3.2 0 3.6-.1 4.8-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.3 2.2 12c0-3.2 0-3.6.1-4.8C2.4 3.9 4 2.3 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zm0-2.2C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12c0 3.3 0 3.7.1 4.9.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24c3.3 0 3.7 0 4.9-.1 4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9 0-3.3 0-3.7-.1-4.9-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 100 12.4A6.2 6.2 0 0012 5.8zM12 16a4 4 0 110-8 4 4 0 010 8zm6.4-11.8a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z\"/></svg>",
    "naver": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z\"/></svg>"
};
  var EMAIL_REFUSAL_HTML = "<div class=\"modal-overlay\" id=\"emailRefusalModal\" onclick=\"if(event.target===this)closeEmailRefusalModal()\">\n    <div class=\"modal-box email-refusal-box\" role=\"dialog\" aria-modal=\"true\" aria-label=\"이메일무단수집거부 안내\">\n      <div class=\"modal-head\">\n        <h2 class=\"modal-title\">이메일무단수집거부</h2>\n        <button class=\"modal-close\" onclick=\"closeEmailRefusalModal()\">✕</button>\n      </div>\n      <div class=\"modal-body email-refusal-body\">\n        <p class=\"er-intro\">\n          웹사이트에 게시된 이메일 주소가 전자우편수집 프로그램이나\n          그 밖의 기술적장치를 이용하여 무단으로 수집되는 것을 거부하며,\n          이를 위반시 정보통신망법에 의해 형사처벌을 유념하시기 바랍니다.\n        </p>\n        <div class=\"er-law-title\">\n          정보통신망 이용촉진 및 정보보호등에 관한 법률 제 50조의 2\n        </div>\n        <div class=\"er-law-sub\">전자우편주소의 무단수집행위 등 금지</div>\n        <div class=\"er-article\">\n          <div class=\"er-num\">1항</div>\n          <div class=\"er-text\">\n            누구든지 전자우편 주소의 수집을 거부하는 의사가 명시된 인터넷 홈페이지에서 자동으로\n            전자우편 주소를 수집하는 프로그램 및 그 밖의 기술적 장치를 이용한 전자우편\n            주소를 수집하여서는 아니 된다\n          </div>\n        </div>\n        <div class=\"er-article\">\n          <div class=\"er-num\">2항</div>\n          <div class=\"er-text\">\n            누구든지 제 1항의 규정을 위반하여 수집된 전자우편 주소를 판매·유통 하여서는 안 된다\n          </div>\n        </div>\n        <div class=\"er-article\">\n          <div class=\"er-num\">3항</div>\n          <div class=\"er-text\">\n            누구든지 제 1항 및 제 2항의 규정에 의하여 수집·판매 및 유통이 금지된 전자우편주소임을\n            알고 이를 정보전송에 이용하여서는 아니된다\n          </div>\n        </div>\n        <div class=\"er-footer-btn\">\n          <button class=\"btn-primary\" onclick=\"closeEmailRefusalModal()\">확인</button>\n        </div>\n      </div>\n    </div>\n  </div>";

  /* ════════════════════════════════════════════════
     아래는 그리는 장치 — 평소에는 고칠 필요 없음
     ════════════════════════════════════════════════ */

  /* 이 파일을 부른 주소에서 사이트 맨 위 폴더까지의 길 (맨 위 페이지는 '', 하위 폴더는 '../') */
  var me = document.currentScript;
  var base = me ? (me.getAttribute('src') || '').replace(/assets\/js\/site-menu\.js.*$/, '') : '';
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\?.*$/, '');
  if (page.indexOf('.') < 0) page += '.html';          /* 확장자 없이 연 주소(/about) 대비 */
  var isHome = base === '' && (page === 'index.html');

  function resolve(href) {
    if (isHome && href.indexOf('index.html#') === 0) return href.slice('index.html'.length);
    return base + href;
  }

  function todayKST() {
    try {
      return new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    } catch (e) {
      var d = new Date();
      return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    }
  }

  function currentLang() {
    try { return localStorage.getItem('tieum-lang') === 'en' ? 'en' : 'ko'; }
    catch (e) { return 'ko'; }
  }

  var today = todayKST();
  var texts = [];   /* { el, ko, en, attr } — 언어를 바꿀 때 글자만 갈아 끼운다 */
  function track(el, ko, en, attr) { texts.push({ el: el, ko: ko, en: en, attr: attr }); return el; }

  function el(tag, cls, ko, en) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (ko !== undefined) track(e, ko, en === undefined ? ko : en);
    return e;
  }
  function link(href, ko, en, cls) {
    var a = el('a', cls, ko, en);
    a.href = resolve(href);
    return a;
  }
  function logoParts(parent, withKr) {
    parent.appendChild(el('span', 'logo-t')).textContent = 'T';
    parent.appendChild(el('span', 'logo-rest')).textContent = 'IEUM';
    if (withKr) parent.appendChild(el('span', 'logo-kr')).textContent = '티움';
  }
  function externalLink(href) {
    var a = document.createElement('a');
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  /* ── ① 상단 가로 메뉴 그리기 ── */
  function renderTopNav(nav) {
    nav.textContent = '';

    var logo = document.createElement('a');
    logo.href = resolve('index.html'); logo.className = 'logo';
    logoParts(logo, true);
    nav.appendChild(logo);

    var ul = el('ul', 'nav-links'); ul.id = 'navLinks';
    TOP_NAV.forEach(function (item) {
      var li = el('li', 'nav-item');
      var a = link(item[0], item[1], item[2]);
      if (item[3].indexOf(page) >= 0) { a.className = 'active'; a.setAttribute('aria-current', 'page'); }
      li.appendChild(a); ul.appendChild(li);
    });
    nav.appendChild(ul);

    /* 멤버십 가입 창은 메인 화면에만 있다 */
    if (isHome) {
      var mb = el('button', 'btn-membership', '멤버십 가입', 'Join Membership');
      mb.type = 'button'; mb.id = 'btnMembership';
      mb.addEventListener('click', function () { if (window.openMembershipModal) window.openMembershipModal(); });
      nav.appendChild(mb);
    }
    nav.appendChild(link('index.html#support', '후원하기', 'Donate', 'btn-donate'));

    var sw = el('div', 'lang-switcher');
    [['ko', '한국어'], ['en', 'English']].forEach(function (l, i) {
      if (i) sw.appendChild(el('span', 'lang-sep')).textContent = '|';
      var b = el('button', 'lang-btn'); b.type = 'button';
      b.setAttribute('data-lang', l[0]); b.textContent = l[1];
      b.addEventListener('click', function () { if (window.setLang) window.setLang(l[0]); });
      sw.appendChild(b);
    });
    nav.appendChild(sw);

    var hb = el('button', 'hamburger'); hb.type = 'button'; hb.id = 'hamburger';
    hb.setAttribute('aria-expanded', 'false'); hb.setAttribute('aria-controls', 'megaPanel');
    track(hb, '메뉴 열기', 'Open menu', 'aria-label');
    hb.innerHTML = '<span></span><span></span><span></span>';
    nav.appendChild(hb);
  }

  /* ── ② 펼침 메뉴 그리기 ── */
  function renderMega(panel) {
    var inner = el('div', 'mega-inner');
    MENU.forEach(function (groups) {
      var col = el('div', 'mega-col');
      groups.forEach(function (group, gi) {
        var title = el('p', 'mega-col-title', group.ko, group.en);
        if (gi > 0) title.style.marginTop = '24px';
        col.appendChild(title);
        var ul = document.createElement('ul');
        group.links.forEach(function (item) {
          var li = document.createElement('li');
          var a = document.createElement('a');
          a.href = resolve(item[0]);
          a.appendChild(el('span', null, item[1], item[2]));
          var badge = item[3];
          if (badge && today <= badge.until) {
            var b = el('span', null, badge.ko, badge.en);
            b.style.cssText = 'color:#F5A623;font-size:.75em;font-weight:700;margin-left:.3em';
            a.appendChild(b);
          }
          li.appendChild(a); ul.appendChild(li);
        });
        col.appendChild(ul);
      });
      inner.appendChild(col);
    });
    panel.textContent = '';
    panel.appendChild(inner);
  }

  /* ── ③ 푸터 그리기 ── */
  var LEGAL_STYLE = 'color:inherit;opacity:.7;text-decoration:underline;';
  function sep(p) { p.appendChild(document.createTextNode(' · ')); }

  function renderFooter(footer) {
    var F = FOOTER;
    footer.textContent = '';
    var container = el('div', 'container');
    var grid = el('div', 'footer-grid');

    var brand = el('div', 'footer-brand');
    var logo = document.createElement('a');
    logo.href = resolve('index.html'); logo.className = 'footer-logo';
    logoParts(logo, false);
    brand.appendChild(logo);
    brand.appendChild(el('p', 'footer-tagline', F.tagline[0], F.tagline[1]));
    brand.appendChild(el('p', 'footer-slogan')).textContent = 'The bridge that connects the joy of learning.';
    brand.appendChild(el('p', 'footer-desc', F.desc[0], F.desc[1]));
    var social = el('div', 'social-links');
    F.social.forEach(function (s) {
      var a = externalLink(s[0]);
      track(a, s[1], s[2], 'aria-label');
      a.innerHTML = SVG[s[3]];
      social.appendChild(a);
    });
    brand.appendChild(social);
    grid.appendChild(brand);

    F.columns.forEach(function (c) {
      var col = el('div', 'footer-links');
      col.appendChild(el('h4', null, c.ko, c.en));
      var ul = document.createElement('ul');
      c.links.forEach(function (l) {
        var li = document.createElement('li');
        li.appendChild(link(l[0], l[1], l[2]));
        ul.appendChild(li);
      });
      col.appendChild(ul);
      grid.appendChild(col);
    });
    container.appendChild(grid);

    var bottom = el('div', 'footer-bottom');
    /* data-i18n 표시: i18n.js 가 이 줄들을 다른 문구로 덮어쓰지 않게 (빈 이름표라 무시됨) */
    var copy = el('p', null, F.copy[0], F.copy[1]); copy.setAttribute('data-i18n', 'site-menu');
    bottom.appendChild(copy);
    bottom.appendChild(el('p', null, F.reg[0], F.reg[1]));

    var legal = document.createElement('p');
    F.legal.forEach(function (l, i) {
      if (i) sep(legal);
      var a = link(l[0], l[1], l[2]);
      a.style.cssText = LEGAL_STYLE;
      if (l[0] === page) a.style.opacity = '1';
      legal.appendChild(a);
    });
    sep(legal);
    var er = el('button', null, F.emailRefusal[0], F.emailRefusal[1]);
    er.type = 'button';
    er.style.cssText = 'background:none;border:none;color:inherit;opacity:.7;text-decoration:underline;cursor:pointer;font-family:inherit;font-size:inherit;padding:0;';
    er.addEventListener('click', function () { window.openEmailRefusalModal(); });
    legal.appendChild(er);
    bottom.appendChild(legal);

    var rep = el('p', 'footer-report');
    rep.appendChild(track(document.createElement('span'), F.reportLabel[0], F.reportLabel[1]));
    F.report.forEach(function (r, i) {
      if (i) rep.appendChild(document.createTextNode(' · '));
      var a = externalLink(r[0]);
      a.title = r[3];
      track(a, r[1], r[2]);
      rep.appendChild(a);
    });
    bottom.appendChild(rep);

    container.appendChild(bottom);
    footer.appendChild(container);
  }

  /* ── 이메일무단수집거부 안내 창 (모든 페이지 공용) ── */
  window.openEmailRefusalModal = function () {
    var m = document.getElementById('emailRefusalModal');
    if (!m) {
      var box = document.createElement('div');
      box.innerHTML = EMAIL_REFUSAL_HTML;
      m = box.querySelector('#emailRefusalModal');
      document.body.appendChild(m);
    }
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  window.closeEmailRefusalModal = function () {
    var m = document.getElementById('emailRefusalModal');
    if (m) m.classList.remove('open');
    document.body.style.overflow = '';
  };

  /* ── 언어 바꾸기 (i18n.js 가 부른다) ── */
  function setLang(lang) {
    var k = lang === 'en' ? 'en' : 'ko';
    texts.forEach(function (t) {
      if (!t.el.isConnected) return;
      if (t.attr) t.el.setAttribute(t.attr, t[k]);
      else t.el.textContent = t[k];
    });
  }

  /* ── 그리기 ──
     가로 메뉴·펼침 메뉴는 이 파일이 불리는 즉시(머리말 안에서) 그린다.
     푸터는 페이지 끝의 <footer id="footer"> 바로 뒤에서 TieumMenu.footer() 로 그린다. */
  var nav = document.getElementById('siteNav');
  if (nav) renderTopNav(nav);
  var panel = document.getElementById('megaPanel');
  if (panel) renderMega(panel);
  setLang(currentLang());

  window.TieumMenu = { withPath: withPath, joinPath: joinPath, 
    setLang: setLang,
    footer: function () {
      var f = document.getElementById('footer');
      if (!f) return;
      var start = texts.length;
      renderFooter(f);
      var k = currentLang();
      texts.slice(start).forEach(function (t) {
        if (t.attr) t.el.setAttribute(t.attr, t[k]); else t.el.textContent = t[k];
      });
    }
  };
})();
