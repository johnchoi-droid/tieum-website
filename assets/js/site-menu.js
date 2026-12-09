/* ====================================================
   티움 상단 펼침 메뉴 — 모든 페이지 메뉴의 원본은 이 파일 하나입니다.

   · 메뉴 항목을 더하거나 빼거나 이름을 바꾸려면 아래 MENU 만 고칩니다.
     (각 페이지 HTML 에는 빈 <div id="megaPanel"> 만 있고, 내용은 여기서 채웁니다.)
   · 고친 뒤에는 각 페이지의 site-menu.js?v= 숫자를 하나 올려야
     방문자 브라우저가 새 메뉴를 바로 받아 옵니다.
   · 한 줄 = [주소, 한국어 이름, 영어 이름, (선택) 딱지]
     딱지 { ko, en, until:'YYYY-MM-DD' } 는 until 날짜(한국 시간)까지만 보이고
     다음 날부터 저절로 사라집니다.
   · 주소는 사이트 맨 위 폴더 기준으로 적습니다. 메인 화면에서는
     'index.html#about' 이 자동으로 '#about'(같은 화면 안 이동)으로 바뀝니다.
   ==================================================== */
(function () {
  'use strict';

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
      ['star/',                     'STAR 오픈 특강',     'STAR Open Lecture',
        { ko: '모집', en: 'Open', until: '2026-12-11' }],   /* 신청 마감일 */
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

  var panel = document.getElementById('megaPanel');
  if (!panel) return;

  /* 이 파일을 부른 주소에서 사이트 맨 위 폴더까지의 길을 알아낸다.
     (맨 위 폴더의 페이지는 '', 하위 폴더의 페이지는 '../') */
  var me = document.currentScript;
  var base = me ? (me.getAttribute('src') || '').replace(/assets\/js\/site-menu\.js.*$/, '') : '';
  var isHome = base === '' && /\/(index\.html)?$/.test(location.pathname);

  function resolve(href) {
    if (isHome && href.indexOf('index.html#') === 0) return href.slice('index.html'.length);
    return base + href;
  }

  /* 오늘 날짜(한국 시간) — 'YYYY-MM-DD' */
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
  var texts = [];   /* { el, ko, en } — 언어를 바꿀 때 글자만 갈아 끼운다 */

  function track(el, ko, en) {
    texts.push({ el: el, ko: ko, en: en });
    return el;
  }

  var inner = document.createElement('div');
  inner.className = 'mega-inner';

  MENU.forEach(function (groups) {
    var col = document.createElement('div');
    col.className = 'mega-col';

    groups.forEach(function (group, gi) {
      var title = document.createElement('p');
      title.className = 'mega-col-title';
      if (gi > 0) title.style.marginTop = '24px';
      col.appendChild(track(title, group.ko, group.en));

      var ul = document.createElement('ul');
      group.links.forEach(function (item) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = resolve(item[0]);
        a.appendChild(track(document.createElement('span'), item[1], item[2]));

        var badge = item[3];
        if (badge && today <= badge.until) {
          var b = document.createElement('span');
          b.style.cssText = 'color:#F5A623;font-size:.75em;font-weight:700;margin-left:.3em';
          a.appendChild(track(b, badge.ko, badge.en));
        }
        li.appendChild(a);
        ul.appendChild(li);
      });
      col.appendChild(ul);
    });

    inner.appendChild(col);
  });

  function setLang(lang) {
    var key = lang === 'en' ? 'en' : 'ko';
    texts.forEach(function (t) { t.el.textContent = t[key]; });
  }

  setLang(currentLang());
  panel.textContent = '';
  panel.appendChild(inner);

  /* i18n.js 가 언어를 바꿀 때 부른다 */
  window.TieumMenu = { setLang: setLang };
})();
