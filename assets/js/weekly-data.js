/**
 * 티움 위클리 데이터 — 한 주간의 AI·교육 뉴스를 사무국장이 정리한 주간 리포트
 * ─────────────────────────────────────────────────
 * 새 호 추가 방법:
 *   1. 아래 배열 맨 앞에 새 객체를 추가하세요 (최신이 맨 위).
 *   2. id는 'wk-YYYY-WW' 형식(ISO 주차)으로 작성하세요.
 *   3. content 안에 HTML로 본문을 작성하세요. 인라인 SVG 도표를 넣어도 됩니다.
 * ─────────────────────────────────────────────────
 */

window.WEEKLY_DATA = [
  {
    id:      'wk-2026-53',
    issue:   16,
    period:  '2026-12-28/2027-01-01',
    label:   '2026년 12월 28일 – 2027년 1월 1일',
    title:   '제16호 — 이미 아는 것부터 묻는 힘',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. AI에게 열 번만 물을 수 있는 수행평가에서 한 고3 학생은 이미 아는 것부터 물어 AI를 시험했습니다. 교육부는 묻기 전에 자기 생각부터 세우라는 안내서를 냈습니다. AI에게 잘 묻는 힘은 AI 밖에서, 책과 사람 곁에서 쌓입니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 12월 28일 – 2027년 1월 1일 · 티움 위클리 제16호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 새해 복 많이 받으십시오. 티움 사무국장 최주안입니다. 2027년의 첫 위클리를 새해 첫날에 띄웁니다.</p>
      <p>AI에게 딱 열 번만 물을 수 있다면 무엇부터 물으시겠습니까? 대전의 한 고3 학생은 이미 아는 것부터 물었습니다. 질문을 낭비한 것이 아닙니다. AI가 믿을 만한지 먼저 시험해 본 것입니다. <strong>아는 것이 있어야 AI를 시험할 수 있습니다. 그러면 그 아는 것은 어디서 쌓일까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-53.jpg" alt="일러스트 — 눈 내린 새해 아침 거실 탁자에서 소년이 손으로 쓴 공책과 노트북을 견주어 보고, 곁에 앉은 할머니가 미소 지으며 공책을 가리키고 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">내 공책이 있어야, 화면의 답이 맞는지 견주어 볼 수 있습니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 35건, 해외 35건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">12/28(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">12/29(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">12/30(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">12/31(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">1/1(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — AI를 얼마나 쓰느냐보다 어떻게 확인하고 판단하느냐를 묻는 기사가 많았습니다. 비판적 사고력이 높게 나온 중학교 수업과 채용 면접의 조언이 함께 실렸습니다.</li>
        <li><strong>화</strong> — 국내에서는 질문 열 번의 수행평가와 &lsquo;교육의 중심은 사람&rsquo;이라는 신년사가 나왔습니다. 해외에서는 예술고 학생들의 목소리와 AI 튜터를 써 본 학생들의 경험이 보도되었습니다.</li>
        <li><strong>수</strong> — 교육부의 생성형 AI 활용 안내서가 나왔습니다. 미국에서는 새해에 시행될 학생 보호 법들이 소개되었습니다.</li>
        <li><strong>목</strong> — 학교의 공통 기준 공백과 윤리원칙 개정이 다뤄졌습니다. 해외에서는 교사 연수 부족과 AI 없이 배울 권리를 요구하는 학부모들이 화제였습니다.</li>
        <li><strong>금</strong> — 새해 첫날에는 인문학 진흥계획과 숙제를 대신하는 AI 시대의 배움을 묻는 기사가 실렸습니다. 해외에서는 효과를 증명하라는 요구가 커졌습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>묻기 전에, 내 생각부터</strong> — 한국교총이 교원과 교육행정직 4,455명에게 물었더니, <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE1QMC1LU0xmdWVteEZDcHlXenVtM2NjOXQzQ1lZbGI5c1gxaVV5dGVuVVhtQlp2MEh3TmR5ZjIzQ1BzVTM3cDFLRE5xMWd3V1FES0ZOYmY2LWVBOU9GYUo4Yw?oc=5" target="_blank" rel="noopener">학교에 공통 기준이 없어 교사 개개인이 판단한다는 응답이 55%</a>였습니다. 구체적인 공통 기준이 있다는 응답은 5.8%였습니다. 그 빈자리에 교육부와 과학기술정보통신부가 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE8tSHpxZVp3UTJOZGNlZWF5X1o2RWRKMEFybnpYV0FHZGlWSTg3Ymg0NVhGQTNsOS1FMHk2UDlRaTl2WGcwbVBSSDc2eUhRYnNMaENud0JkeENiUU5VXzZZZE5lTU9SWDREWjRidtIBcEFVX3lxTE1LR0FTOVBTaGx5WTF6U2k4M0pjTWNCNENkcHhRNE1ianFpVzhCYzlwRjhPa0JIZnItdHRCbVViX1FtQUN3RG5tTzdWN0hvRnFmVHZMR1FXOUNIZTFMSWhwdlQ2bkdOby1RT19TSzI5aXc?oc=5" target="_blank" rel="noopener">초등학생용, 중·고등학생용, 교사용 생성형 AI 활용 안내서</a>를 내놓았습니다. 중·고등학생용 안내서는 AI에 묻기 전에 자기 생각부터 세우고, 받은 답이 맞는지 따져 보라고 말합니다. 바다 건너 캘리포니아에서는 <a href="https://news.google.com/rss/articles/CBMivAFBVV95cUxNYXJlcjZvRXBldFFHbS1KQWYxbk9BVDhZUHRKYUdGRVc1Vm5vNEVxLXFVU21mYndEa3dCakJrVVVkWUxMRFhuUm40NnpzMG03LUlsTDUxZ29hYUFYQW51Q2NNM0dXVE1VdS1LNW1ZaTBnMWx2RXVQQVhlLW5reGFydndKM2hzMHdFd01GMVNCY3dEeHJBMjF2eWJscXdGZEhPTnA0LXRXakd5THRzdWdoeHJFbzE2Zk5IREctSA?oc=5" target="_blank" rel="noopener">공립학교의 교직원은 AI가 아니라 사람이어야 한다</a>고 법에 적었습니다. 당장 교실을 바꾸는 법은 아니지만, 가르치는 자리는 사람의 것이라고 미리 그어 둔 선입니다.<br/><br/></li>
        <li><strong>아는 것부터 물어 AI를 시험하다</strong> — 대전 서일고 3학년 미적분 수행평가에는 조건이 하나 있었습니다. AI를 써도 되지만 <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE94aGFNZzl4UFVoSXczUUtXUUItLWE0bDdEQ0NqX3E5MWlPYV9Ec0hPbHdjRjZGbkFPWklfc2Y5VHlHRHFmTFRLWl96QzFWRFE3TUFoNzV0bTZNVVZURUZn0gFfQVVfeXFMT3hoYU1nOXhQVWhJdzNRS1dRQi0tYTRsN0RDQ2pfcTkxaU9hX0RzSE9sd2NGNkZuQU9aSV9zZjlUeUdEcWZMVEtaX3pDMVZEUTdNQWg3NXRtNk1VVlRFRmc?oc=5" target="_blank" rel="noopener">질문은 열 번까지</a>입니다. 한 학생은 귀한 첫 질문을 이미 아는 내용에 썼습니다. AI가 수열의 개념을 제대로 설명하는지부터 확인한 것입니다. 베껴 낼 줄 알았던 교사의 예상과 달리, 학생들이 오히려 AI를 평가하고 있었습니다. 채용 현장의 조언도 닮았습니다. 런던의 한 AI 컨설팅 회사 공동창업자는 CNBC에 <a href="https://news.google.com/rss/articles/CBMic0FVX3lxTE5fRFUyMTBPY2lpN1dieDlqMDlPUWk5M2JyZS1wOE0yQk9NSVIzcmx3S1I0N2tXcGdDdTV1LS02aGw4VWtxTUQ4c29feS0yNkpxTkRkZDZMVE5vU0doWklzYmJXTXY4NWszOUxQYThHT1ZGYUXSAXhBVV95cUxOVUpKTWVEYkNVQjBfUURzZXhfTE80VmVYdU5fT3g1ZVJlVEhqNDlwdnJiVHNaTWx6bGZ6ZWxKNFhhTzZ1STJoeGJQNXljNEFVXy1zX0tiMnBTbmNQUFA4M0Zxb3VYRV8xYkVfQUVqTEpfeDZFTVgybzg?oc=5" target="_blank" rel="noopener">내가 잘 아는 주제를 AI에게 물어보면 &lsquo;자신 있게 틀린 답&rsquo;이 어떻게 생겼는지 금세 배운다</a>고 말했습니다. 인천운서중에서는 AI를 활용해 수업한 1학년 학생들이 <a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE9iRGtLN0JPOWNUVkt6bHBsN3BLWWlmb0E2dmpPSjg4SDd2V19HMUZlU1hIeGwyNmlFckt0ak5ZTGF6dVpEbGxQaF9hQ2ktQnBUVmlrSnRGM0dsT1I3UDhWQkthUlNWMmJTbHVkNzZsMA?oc=5" target="_blank" rel="noopener">비판적 사고 평가에서 22점 만점에 12.77점</a>을 받아, 비슷한 학군의 비교 학교(10.19점)보다 높았습니다. 한 학교의 결과이니 조심해서 읽어야 하지만, 그 수업에는 직접 재고, 토론하고, 손으로 성찰 일지를 쓰는 시간이 함께 있었습니다. 반대편 숫자도 있습니다. 한 조사에서 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTFBlVnFjeU1wV3d4VklsNlRJUEZjZW1sc1ltTVQ2X0QwVjBPMHpiRTZXM01zeEp1VkRZSnA5a09iM0Z5Nm0xUVZHMHNIR1l2bVB1QjZEMlFYT3hDZw?oc=5" target="_blank" rel="noopener">AI 활용 콘텐츠를 구분할 수 있다고 답한 70세 이상은 4.6%</a>였습니다. 스스로 매긴 답이지만, 10대(56.9%)와의 거리가 멉니다.<br/><br/></li>
        <li><strong>그 바탕은 책과 사람 곁에서 쌓인다</strong> — 정부는 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTFBOT0MxWU5fSFlQdkplMkY3eHRWMXpIN2FNR3J0bFVuYnVjX0sxQ1FQOGRDWnZ3RDM5NVU3aXJhSTIyWG5keXVVTFlQZG1QMDVya0IxZzlxOWdCQmplMlcwUElOMUJkcGdxLUFJdEloUXk?oc=5" target="_blank" rel="noopener">앞으로 5년의 인문학 진흥 기본계획</a>을 확정했습니다. 학교의 독서·인문교육을 넓히고, AI가 주는 정보를 그대로 받아들이기보다 스스로 판단하도록 돕겠다는 내용이 담겼습니다. 뉴욕에서 학교의 AI 사용을 멈추자고 나선 한 어머니는 <a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxNZUFlclZvcDFYZnhlSkNRQ0ZEbnBCbnVRQlRodmVtVXpoVmU2ZDZZc2RRVDVfOWlzaTFxbndrOVE3a1dxTUFINXd5SEFxYUh6b3gwRkRiNHpab1JOMUZBWFlBZXEyblFUR3dOejlxTGVCcWdLVzhfeEFsenZ3S0R6VnhIRDJOUmNaX0FCY2NBelExMjVTWnBaTHpNUUI2WmQ3M1A5MGJFZ21CVFVwTV9oMmYxcmV4cmFGMVFj?oc=5" target="_blank" rel="noopener">4학년이던 아들이 &ldquo;엄마, 책이 다 없어졌어요&rdquo; 하고 돌아온 날</a>을 이야기했습니다. 지난가을 뉴욕에서는 예술고 학생들이 생성형 AI에 반대하며 행진했습니다. 한 학생은 <a href="https://news.google.com/rss/articles/CBMid0FVX3lxTE9oZVZRZFNQQ0VtMU1VUTdKbGhYc0FiQnpWV0xJblJHaVJidmh5YzVtb29qa2ZVQ05XUTZGVFA4M1FYOUw1V1NNMkxTSHh6NGNoVkgyWUx5WV9kd3lmVUJTSEtNZVhWUW13YlBKWUNnU1RWaHJHdVY4?oc=5" target="_blank" rel="noopener">&ldquo;꼭 잘할 필요는 없다. 내 것이기만 하면 된다&rdquo;</a>고 말했습니다. 가르칠 어른의 준비는 아직 더딥니다. 미국의 한 교육기업이 낸 보고서에서 <a href="https://news.google.com/rss/articles/CBMiO0FVX3lxTE5ORzdqYzJoODQ2c24xSm1KSGJyZm81cjEwcVJ2U01RVEZaZVlBakhybWN3VFNKZmREbUZr?oc=5" target="_blank" rel="noopener">초·중·고 교사 45%가 정식 AI 연수를 받은 적이 없다</a>고 답했습니다. 그래도 함께 배우는 집이 있습니다. AI를 반기던 최고경영자 어머니와 꺼리던 대학생 딸은 <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxOTnBNRldpUnRScnQyQk91bzN6aWxkZkw2M0lybUFZOHNmTWVyTlRMWWJsY3VES05hUTVwdmlvTXJmallYaEpFT1FrWEgyd1FJVTZ4akhPTW56UEt2ZnVrbEE1UDlIWEh3YUdmT3Bkc0JmNWZkejJMZUY0WW53aFVLSVZKSC10b1JpWnNLeldRWGlDcjktYWFzZ21Wc0pCQXR0?oc=5" target="_blank" rel="noopener">반년 사이 서로에게 한 걸음씩 다가갔다</a>고 함께 글을 썼습니다. 딸은 AI 수업을 들었고, 어머니는 더 어려운 질문을 하기 시작했습니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">21</text>
<text class="lb" x="140" y="59" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="45" width="225.2" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="383.2" y="59">11</text>
<text class="lb" x="140" y="89" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="75" width="204.8" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="362.8" y="89">10</text>
<text class="lb" x="140" y="119" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="105" width="184.3" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="342.3" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="135" width="163.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="321.8" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">격차·형평</text>
<rect x="150" y="165" width="102.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="260.4" y="179">5</text>
<text class="lb" x="140" y="209" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="195" width="61.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="219.4" y="209">3</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="61.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="219.4" y="239">3</text>
</svg>
      <p style="margin-top:14px;">이번 주 첫째는 <strong>정책·가이드라인</strong>으로 지난주와 같은 21건입니다. 세 주 연속 첫째입니다. 가장 많이 늘어난 것은 <strong>사고력·정서·의존 경고</strong>(6건→11건)입니다. 경고만 늘어난 것은 아닙니다. 생각하는 힘을 어떻게 기를지 보여 주는 수업 이야기도 여기에 들어 있습니다. 현장·체험·진로(8건→10건)와 격차·형평(3건→5건)도 늘었고, 리터러시 제도화는 9건으로 같았습니다. 기업·직장 AI교육(10건→8건)과 안전·개인정보(4건→3건)는 줄었습니다. 가장 크게 줄어든 것은 <strong>교사·리더의 역할</strong>(9건→3건)입니다. 아이 곁에 설 어른의 이야기가 다시 적어진 것이 마음에 걸립니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>AI에게 잘 묻는 힘은 AI 밖에서 쌓입니다. 내가 아는 것이 있어야, AI의 답이 맞는지 견주어 볼 수 있습니다.</strong></p>
      <p>지난주에 출처를 끝까지 열어 보자고 말씀드렸는데, 이번 주에 저희가 먼저 그 일을 겪었습니다. 티움의 아침 브리핑은 AI가 기사를 요약해 만듭니다. 그 요약에는 고3 학생들이 &lsquo;이미 아는 내용부터 질문하는 비효율적 패턴을 보였다&rsquo;고 적혀 있었습니다. 원문을 열어 보니 반대였습니다. 기사 속 학생은 AI의 답이 맞는지 가려 보려고 아는 것부터 물었습니다. 요약만 읽었다면 이 지혜로운 학생을 거꾸로 소개할 뻔했습니다.</p>
      <p>그 수업을 이끈 교사는 AI와 주고받으면서도 생각의 주도권을 스스로 쥐는 힘을 &lsquo;인지적 독립&rsquo;이라고 불렀습니다. 그리고 그 전제로 기초 지식을 쌓을 시간을 꼽았습니다. 저는 여기에 목표를 더하고 싶습니다. 무엇을 알고 싶은지 먼저 정하고, 이미 아는 것을 손에 쥔 사람은 AI에 끌려가지 않습니다. 배움의 주도권은 그렇게 지켜집니다.</p>
      <p>티움의 <a href="future-academy.html#fa2">제2기 미래아카데미</a>도 목표를 먼저 세우는 일에서 출발합니다. 삶의 기준을 세우고, 문제를 탐색하고, 해결책을 팀원들과 함께 찾는 12주 과정입니다. 접수를 <strong>1월 4일(월)까지 연장</strong>했고, 1월 9일에 개강합니다. 새해에 무언가를 시작하려는 청년이 곁에 있다면 한 번 전해 주시면 고맙겠습니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 내가 가장 잘 아는 것 하나를 AI에게 물어보십시오. 오래 해 온 일도 좋고, 고향 이야기도 좋고, 아이가 푹 빠진 공룡도 좋습니다. 그리고 가족과 함께 채점해 보십시오. &ldquo;AI가 몇 점일까, 우리가 매겨 볼까?&rdquo; 그 자리에서는 아이가 선생님이 됩니다.</p>
      <p>새해에도 한 주에 한 번, 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE1QMC1LU0xmdWVteEZDcHlXenVtM2NjOXQzQ1lZbGI5c1gxaVV5dGVuVVhtQlp2MEh3TmR5ZjIzQ1BzVTM3cDFLRE5xMWd3V1FES0ZOYmY2LWVBOU9GYUo4Yw?oc=5" target="_blank" rel="noopener">[미래교육] 학교 공통 AI 기준 없다 55%…교육부 윤리원칙, 4년 만에 손본다</a> <span style="color:#718096;font-size:.86em;">· 전북미래교육신문 · 12/31</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE8tSHpxZVp3UTJOZGNlZWF5X1o2RWRKMEFybnpYV0FHZGlWSTg3Ymg0NVhGQTNsOS1FMHk2UDlRaTl2WGcwbVBSSDc2eUhRYnNMaENud0JkeENiUU5VXzZZZE5lTU9SWDREWjRidtIBcEFVX3lxTE1LR0FTOVBTaGx5WTF6U2k4M0pjTWNCNENkcHhRNE1ianFpVzhCYzlwRjhPa0JIZnItdHRCbVViX1FtQUN3RG5tTzdWN0hvRnFmVHZMR1FXOUNIZTFMSWhwdlQ2bkdOby1RT19TSzI5aXc?oc=5" target="_blank" rel="noopener">교육부, '생성형 인공지능(AI) 활용 안내서' 배포</a> <span style="color:#718096;font-size:.86em;">· 교육언론[창] · 12/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMivAFBVV95cUxNYXJlcjZvRXBldFFHbS1KQWYxbk9BVDhZUHRKYUdGRVc1Vm5vNEVxLXFVU21mYndEa3dCakJrVVVkWUxMRFhuUm40NnpzMG03LUlsTDUxZ29hYUFYQW51Q2NNM0dXVE1VdS1LNW1ZaTBnMWx2RXVQQVhlLW5reGFydndKM2hzMHdFd01GMVNCY3dEeHJBMjF2eWJscXdGZEhPTnA0LXRXakd5THRzdWdoeHJFbzE2Zk5IREctSA?oc=5" target="_blank" rel="noopener">미국 새 주법, K-12 학생 AI·기술 사용에 가드레일 설정</a> <span style="color:#718096;font-size:.86em;">· KPBS · 12/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE94aGFNZzl4UFVoSXczUUtXUUItLWE0bDdEQ0NqX3E5MWlPYV9Ec0hPbHdjRjZGbkFPWklfc2Y5VHlHRHFmTFRLWl96QzFWRFE3TUFoNzV0bTZNVVZURUZn0gFfQVVfeXFMT3hoYU1nOXhQVWhJdzNRS1dRQi0tYTRsN0RDQ2pfcTkxaU9hX0RzSE9sd2NGNkZuQU9aSV9zZjlUeUdEcWZMVEtaX3pDMVZEUTdNQWg3NXRtNk1VVlRFRmc?oc=5" target="_blank" rel="noopener">[교육의 재발명②] AI에 물어볼 기회는 딱 10번…고3은 왜 이미 아는 것부터 물었을까</a> <span style="color:#718096;font-size:.86em;">· 경향신문 · 12/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMic0FVX3lxTE5fRFUyMTBPY2lpN1dieDlqMDlPUWk5M2JyZS1wOE0yQk9NSVIzcmx3S1I0N2tXcGdDdTV1LS02aGw4VWtxTUQ4c29feS0yNkpxTkRkZDZMVE5vU0doWklzYmJXTXY4NWszOUxQYThHT1ZGYUXSAXhBVV95cUxOVUpKTWVEYkNVQjBfUURzZXhfTE80VmVYdU5fT3g1ZVJlVEhqNDlwdnJiVHNaTWx6bGZ6ZWxKNFhhTzZ1STJoeGJQNXljNEFVXy1zX0tiMnBTbmNQUFA4M0Zxb3VYRV8xYkVfQUVqTEpfeDZFTVgybzg?oc=5" target="_blank" rel="noopener">테크 CEO의 면접 조언: "AI의 실수를 어떻게 잡아냈는지 설명할 준비를 하라"</a> <span style="color:#718096;font-size:.86em;">· CNBC, 미국 · 12/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE9iRGtLN0JPOWNUVkt6bHBsN3BLWWlmb0E2dmpPSjg4SDd2V19HMUZlU1hIeGwyNmlFckt0ak5ZTGF6dVpEbGxQaF9hQ2ktQnBUVmlrSnRGM0dsT1I3UDhWQkthUlNWMmJTbHVkNzZsMA?oc=5" target="_blank" rel="noopener">인공지능 활용해 수업했더니… 어라, 비판적 사고력이 늘었네</a> <span style="color:#718096;font-size:.86em;">· 한겨레21 · 12/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTFBlVnFjeU1wV3d4VklsNlRJUEZjZW1sc1ltTVQ2X0QwVjBPMHpiRTZXM01zeEp1VkRZSnA5a09iM0Z5Nm0xUVZHMHNIR1l2bVB1QjZEMlFYT3hDZw?oc=5" target="_blank" rel="noopener">70세 이상 스마트폰 보유율 84%…“AI 콘텐츠 구분 가능” 4.6%뿐</a> <span style="color:#718096;font-size:.86em;">· 딜사이트 · 12/31</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMicEFVX3lxTFBOT0MxWU5fSFlQdkplMkY3eHRWMXpIN2FNR3J0bFVuYnVjX0sxQ1FQOGRDWnZ3RDM5NVU3aXJhSTIyWG5keXVVTFlQZG1QMDVya0IxZzlxOWdCQmplMlcwUElOMUJkcGdxLUFJdEloUXk?oc=5" target="_blank" rel="noopener">교육부·문체부, 2027~2031년 인문학 진흥계획 발표…AI 시대 인문교육·독서교육 강화</a> <span style="color:#718096;font-size:.86em;">· 한국강사신문 · 1/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxNZUFlclZvcDFYZnhlSkNRQ0ZEbnBCbnVRQlRodmVtVXpoVmU2ZDZZc2RRVDVfOWlzaTFxbndrOVE3a1dxTUFINXd5SEFxYUh6b3gwRkRiNHpab1JOMUZBWFlBZXEyblFUR3dOejlxTGVCcWdLVzhfeEFsenZ3S0R6VnhIRDJOUmNaX0FCY2NBelExMjVTWnBaTHpNUUI2WmQ3M1A5MGJFZ21CVFVwTV9oMmYxcmV4cmFGMVFj?oc=5" target="_blank" rel="noopener">확산되는 반(反)AI 운동, '아날로그 학습권'을 요구하다</a> <span style="color:#718096;font-size:.86em;">· Mother Jones · 12/31</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMid0FVX3lxTE9oZVZRZFNQQ0VtMU1VUTdKbGhYc0FiQnpWV0xJblJHaVJidmh5YzVtb29qa2ZVQ05XUTZGVFA4M1FYOUw1V1NNMkxTSHh6NGNoVkgyWUx5WV9kd3lmVUJTSEtNZVhWUW13YlBKWUNnU1RWaHJHdVY4?oc=5" target="_blank" rel="noopener">[오피니언] 뉴욕 고교 예술가들의 AI 반대 행진, 뉴욕시는 귀 기울여야</a> <span style="color:#718096;font-size:.86em;">· amNewYork · 12/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiO0FVX3lxTE5ORzdqYzJoODQ2c24xSm1KSGJyZm81cjEwcVJ2U01RVEZaZVlBakhybWN3VFNKZmREbUZr?oc=5" target="_blank" rel="noopener">학생들은 AI 수업에 낙관적, 그러나 미국 교사 절반 가까이는 훈련받지 못해</a> <span style="color:#718096;font-size:.86em;">· Howl.Link · 12/31</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxOTnBNRldpUnRScnQyQk91bzN6aWxkZkw2M0lybUFZOHNmTWVyTlRMWWJsY3VES05hUTVwdmlvTXJmallYaEpFT1FrWEgyd1FJVTZ4akhPTW56UEt2ZnVrbEE1UDlIWEh3YUdmT3Bkc0JmNWZkejJMZUY0WW53aFVLSVZKSC10b1JpWnNLeldRWGlDcjktYWFzZ21Wc0pCQXR0?oc=5" target="_blank" rel="noopener">생산성 3배 높인 CEO 엄마, AI가 싫은 다트머스대 딸 — 세대 간 AI 온도차</a> <span style="color:#718096;font-size:.86em;">· Fortune · 1/1</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-52',
    issue:   15,
    period:  '2026-12-21/2026-12-25',
    label:   '2026년 12월 21일 – 25일',
    title:   '제15호 — 달려 있는 출처, 열어 보는 손',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 강원교육청은 ‘확인하고 내가 결정해요’를 AI 활용 원칙으로 적었습니다. 그러나 한 실험에서 AI 요약 뉴스의 출처를 원문까지 열어 본 경우는 252건 중 19건뿐이었습니다. 출처를 다는 일은 AI가 해도, 열어 보는 손은 사람 곁에서 길러집니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 12월 21일 – 25일 · 티움 위클리 제15호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다. 성탄절에 올해의 마지막 위클리를 띄웁니다.</p>
      <p>지난주에는 AI를 끄는 스위치 이야기를 했습니다. 이번 주에는 AI를 켠 다음의 이야기가 많았습니다. 강원교육청은 &lsquo;확인하고 내가 결정해요&rsquo;를 AI 활용 원칙으로 적었습니다. 좋은 약속입니다. 그런데 같은 주에 나온 한 실험에서는, AI 요약 뉴스에 출처가 달려 있어도 원문까지 열어 본 경우가 252건 중 19건뿐이었습니다. <strong>출처는 이미 달려 있습니다. 그러면 그것을 열어 보는 손은 어디서 길러질까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-52.jpg" alt="일러스트 — 눈 내리는 겨울 저녁 거실 탁자에서 딸이 노트북 옆의 두꺼운 책을 직접 펼쳐 확인하고, 곁에 앉은 아버지가 미소 지으며 함께 들여다보고 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">화면이 답을 주어도, 한 번 더 펼쳐 보는 일은 우리 손으로 합니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 37건, 해외 33건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">12/21(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">12/22(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">12/23(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">12/24(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">12/25(금)</text>
<rect x="78" y="156" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="171" text-anchor="middle">8</text>
<rect x="359.1" y="156" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="171" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내에서는 AI 교과서와 수능 부정행위 대책이 다시 도마에 올랐습니다. 해외에서는 학교의 AI 정책 공백과 시민을 위한 AI 교육이 함께 보도되었습니다.</li>
        <li><strong>화</strong> — 물음이 &lsquo;AI를 어떻게 쓰나&rsquo;에서 &lsquo;AI를 어떻게 분별하나&rsquo;로 옮겨 갔습니다. 위조된 결석 서류와 AI 개발사의 경고가 같은 날 나왔습니다.</li>
        <li><strong>수</strong> — 국내에서는 가정과 지역이 AI 교육의 자리로 떠올랐습니다. 해외 학교는 AI의 위험까지 가르치는 쪽으로 한 걸음 더 나아갔습니다.</li>
        <li><strong>목</strong> — 국내에서는 지자체와 대학으로 AI 교육이 넓어졌습니다. 해외에서는 AI 중심 학교의 그늘과 평가를 다시 설계하는 일이 화제였습니다.</li>
        <li><strong>금</strong> — 출처를 열어 보지 않는다는 실험과 마을에서 함께 배우자는 기고가 나란히 실렸습니다. 해외에서는 기업과 주 정부가 AI 교육의 틀을 짜기 시작했습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>&lsquo;확인하고, 내가 결정한다&rsquo;는 약속이 생기다</strong> — 강원교육청은 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTFBNTHJZQm1DNVc1R25pNjU3TWhGdUM3dmFzV3E4S2xyWDEwTl9kcUY4dEFiamYwYU9LVWdpZFEtRmpkNTBfTFd6QVFGYzJoUU85X0UwcXJ3NzVMeW9zLXh5QlJ1bmpFZ3BuR1o4?oc=5" target="_blank" rel="noopener">학교와 가정이 함께 쓸 생성형 AI 활용 6대 원칙</a>을 내놓았습니다. &lsquo;먼저 생각하며 배워요&rsquo;, &lsquo;확인하고 내가 결정해요&rsquo;, &lsquo;AI의 도움과 출처를 솔직하게 밝혀요&rsquo; 같은 문장입니다. 아이가 바로 읽고 따라 할 수 있는 말로 적었습니다. 교육부 2030청년자문단은 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTFBuM25EX0Y5UGJRYkgyaU4tb05HVU45Ui1TZFdPNVdWay1URnJNOEZRemFHcGpQWHp4ZGFaTDRWVkplZ050My1uaER1dHR3NnJZUEVZMWNOM0czVkJWVHBEd0llQ1BBVXBzNEhULQ?oc=5" target="_blank" rel="noopener">부모와 자녀가 함께 가정의 AI 사용 원칙을 정하도록 돕자</a>고 제안했습니다. 아직은 제안이지만, 약속의 자리를 학교에서 식탁까지 넓혔습니다. 바깥 사정도 비슷합니다. 영국에서는 <a href="https://news.google.com/rss/articles/CBMihAFBVV95cUxQNkZWNmR3SUdqMTdNZnlpWndOQktONjVFUTBua3k1STRUR2NMazI3Y1k2Vm1GV2Y2Q2t0NUozSl81UEJMTVhnNlZlb3lkVHRpdUlDSUhfYTVYUmZfeEo4dWJaTXVFd2o4Vms4UDJHVGJxTmMybXlVYS1MYl9NZGhnSHlIcXQ?oc=5" target="_blank" rel="noopener">잉글랜드 학교 3곳 중 1곳만 실질적인 AI 정책을 갖췄다</a>는 조사가 나왔습니다. 미국 보스턴글로브에는 <a href="https://news.google.com/rss/articles/CBMilgFBVV95cUxPOG9fdWY4QjE3VEVrMDNKd205N3c3LXNINE53N1ZOZkhXQnFEdUJZQjhGSFdwN0FQeEVoel9IX1ZWOEZJNWxsYmpUWl9Xc200M28tbGVRWVlrdm1oZXhYc0l0SHNJazZIV0dtdFJSOEtxanptamRwN2xVUGJZMGFpUWJTR01uY1dwa29VUFl2T3M2LTRIR0E?oc=5" target="_blank" rel="noopener">학교마다 제각각인 AI 정책이 새로운 격차를 만들 수 있다</a>는 기고가 실렸습니다. 규칙이 없는 곳에서는 아이가 혼자 선을 정하게 됩니다. 그래서 짧은 약속 한 줄이라도 먼저 있는 편이 낫습니다.<br/><br/></li>
        <li><strong>출처는 달려 있는데, 열어 보지 않는다</strong> — 그 약속이 얼마나 어려운지 보여 주는 실험이 있었습니다. 연세대 연구진이 참가자 42명에게 AI가 요약한 뉴스를 보여 주었더니, <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CakdFYmxQTF9nX0hGYlV2aFRYUlB4bjI3ZkZFS09oZDFDZEdZLVdGZk5HemtMX1NrUFJpRjlWMGtPWDBpOVFyRHA1M21jck9wQWFNMExB?oc=5" target="_blank" rel="noopener">출처 버튼이 달린 252건 가운데 원문까지 열어 본 것은 19건, 7.5%</a>였습니다. 공공기관처럼 믿을 만한 출처일수록 원문을 덜 열어 보았습니다. 작은 실험이지만 제 모습 같아 뜨끔했습니다. 학교에서는 믿음이 흔들리는 소식이 이어졌습니다. 교육부가 2년 치를 조사해 보니 <a href="https://news.google.com/rss/articles/CBMidkFVX3lxTE1IRUp0VjR6cnA2aHdTNTZXUGx5VnV1OFNacWtXeWZ4elpOblNaODFzS29Nak5Yb3VVak9fZEozSWJTcmpYQmo0M0NKU2I0aUM4N01oeUV2U1VBT1NFUWpQa2stWmpWbE83THBMTl9OODdZeFFNVHfSAWZBVV95cUxPQUJ1NzBhTE9aS0N5UVB0MkhqOFNTNXpqN09jMF82RWpsdi00TnNvY3JlN0NGYnJfSmxCclhWejY3RUZUNFB0dzFDakRrYmhhc0pfQjF1RTdueTlQODNoaEZTTDR0emc?oc=5" target="_blank" rel="noopener">AI로 결석 증빙서류를 꾸며 낸 중고생이 730명</a>(중복 적발 포함)이었습니다. 교사노조 설문에서는 <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTE9FeUpodmE3NmdWYVVtSUpPc01scGZFSmZLYmlZU3QySG5JWmNhaHY3M25DeDktY3p0UkNmQ2xKNXNTelRNcUFKQ0hibGxxcEVuUTJJMlM5VFZfSUnSAWBBVV95cUxNbHc0bTNESWFMVE9XbUJOeXhxUzFlUHJjbEFLUzNwVFhwZmpBazcxOXFsVVFST24zQ2dPSGR2ejY3Qkxac2dVTWZtUkVWUGhfbEszR2NiemhydFlNbEoxd00?oc=5" target="_blank" rel="noopener">교사 47%가 부정행위 기기를 가려내기 어려웠다</a>고 답했습니다. AI를 만드는 회사도 같은 걱정을 꺼냈습니다. 앤트로픽은 호주의 한 조사위원회에 낸 의견서에서 <a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxONDE0ZGVwRWRrTHFhMHhNb1Z1cmV3bFZYOUFlSzB5MFlmYnBIaVo4eDFWRGlvMF9GU3lhN3lPXzZqWS11eWp6SVU3dlB0Q09aMUhQNmc5TmtEMEg4SkNLZkFubXloTlJYSTFWakN6MmMzaFZMM1JXUmZTam1TQ3VTQkxYd2xzM3RjNTZrWExNWjZEYU92akZXTF9hM3VhM2g5MGc?oc=5" target="_blank" rel="noopener">AI가 생각하는 힘을 갉아먹을 수 있다</a>고 밝혔습니다. 런던의 경영대학원에서 강의하는 한 필자는 <a href="https://news.google.com/rss/articles/CBMi0AFBVV95cUxQaFJSVC0wUk1DOU1IM2N4QmZDLXNjTHphdzJUOXB1bjJZa0xqSHUyazFjeFI3N1R6UVgzNmRsNnF0cEZ4NmtvYzhpSFo3eE8yWXdLVlNfSmpIeUFQSGhlRDZtUWJ3YUdkZ3RTUzhzaDF3bnlXMkQ0blZtMl93dFRMVF9Ea0ZfTVM0Nm9NWG9qQ2p5Y3p1MVh1SW5sb3BFcUFxQmVUSHFVQW1TMkJwNHJQZkdlRzAtSjFzYVBTa1U3SUMzdnZBSktrQlRqS041dS1m?oc=5" target="_blank" rel="noopener">졸업생에게 필요한 AI 역량은 사용법이 아니라 판단력</a>이라고 썼습니다. 출처를 다는 일은 AI가 합니다. 열어 보는 일은 사람의 몫으로 남았습니다.<br/><br/></li>
        <li><strong>여는 법은 사람 곁에서 배운다</strong> — 그렇다면 열어 보는 습관은 어디서 배울까요? 미국 버몬트의 교사들은 <a href="https://news.google.com/rss/articles/CBMingFBVV95cUxNdndwTWRFa1dDa19IZEtJeEFxWWFhNHVaa2tSc0pDbE9OLUstS3lrLXhleWVwWU5OZ1NjTkpVRUVSbkJoaWZRd1dfXzY5aE8zWGdzc0xBSGlRLTNYSFlLMi0zNkhod3ZHbkFfX0VCX0Y1SHpob09Na1prUWxBRm1fX0l4di1PN2R4TWxwaVVzeGhwLTlEQUo0RUlfOFE3Zw?oc=5" target="_blank" rel="noopener">AI 리터러시 교육과정을 시범 운영</a>하고 있습니다. 헤칭거 리포트가 전한 <a href="https://news.google.com/rss/articles/CBMiwwFBVV95cUxNcVpMb1YwM1d3ZzQ5WW1vRGF4b0RTMHFzejlueG16b3p0Z0tzQUxrX0lJRGhDeDFabFVuYVlQZERhelpWZmR2Y2lXMzRqcXZoOExNX0xuaGhKVE1xaUcydHZBdmNjdXFfZDJ4V3M2dE05ajFjM3NLVzdPN05RZnoxYm1UdExxNkpqbmtteF9ZbWwwNXVwOXJ3RGl3N25DbUtXVi0zbjRDZWJfMS1CTkV1LWpFOFBqNTU2Yi1tMTk5OVc2eFU?oc=5" target="_blank" rel="noopener">그 교실의 목표는 AI 사용법이 아니라 &lsquo;쓸모 있는 의심&rsquo;</a>이었습니다. 그런데 가르칠 사람을 돕는 일은 더딥니다. 캘리포니아의 한 응답자는 <a href="https://news.google.com/rss/articles/CBMi2wFBVV95cUxQM3ExUDE1QkZPLUtZNUUzTk41TWxjZGxiR0lBOE93dHNUNm5mQUMyalh0c0FMTjEzT0Znc3VwUTdqaGVrOGh4dXRvWEhraXNrMEJUV2UyMW9jbm9WNVFmdDRNejQ4OUFhWWhnX3M3Vmw1bzlhNGc5RGlvSTJUVGxjbFYxN3BFTTRVaDluTEdQNS1RVzlvREdMY0RZTEVjRklWdm1OREVwZjFBbVVUeWNBMlVBRW5BY1ZvbHhTTE5OcU5nQWdXbWVGUWFuRnFVMjRLZHpmRnNxZ0dja3M?oc=5" target="_blank" rel="noopener">교사가 제대로 된 AI 연수를 받느냐는 &lsquo;복권&rsquo;과 같다</a>고 적었습니다. 사람을 덜어 내는 쪽도 있습니다. 더버지는 <a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE82YUllekNSQkFueWR0ektDTV90ZjNrcEZEdTd3MWMtcWYtM1R5Z1ZaZ2dJVUp4bnp6Sk83Ry1TSzVlU3dvZ0NjVWRSc3FxZ296M0ZGMlhORlZ5TGJEZWFfRlZrT1E4VFgxd3c1OEZKUQ?oc=5" target="_blank" rel="noopener">사람이 빠진 &lsquo;AI 기반&rsquo; 학교</a>의 안쪽을 다루었습니다. 에드서지에는 <a href="https://news.google.com/rss/articles/CBMiiAFBVV95cUxOcldOUnhnaFJsb2FSdEdSdHVGMTB0VEliNnZfX2pkeVdqZ2tXUkhBT0pFYmNwOUl0anJiQWc0eDR0cnI1RVB0TkxCZW9MS2ZvTUNyV3FCQVVCM3A0MlhxUzQ2Tk5wNFNkV0x1clVQMk1tREtybDhNcjlHQjNnZkhVekZCSFVTLXN0?oc=5" target="_blank" rel="noopener">AI를 끼워 넣은 교육과정은 대다수 학생에게 도움이 되지 않는다</a>는 기고가 실렸습니다. 국내에서는 반대편 풍경도 있었습니다. <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTFBoWHZ5NXNFR3hRUE5keTZRZThNWFJhcl9pdFppZUw1YVNUSU0xX2lfMDZxOXUyRUJVeFRaVTFoNnJUczJqczdKeEotSlp4QQ?oc=5" target="_blank" rel="noopener">&lsquo;AI에는 교과서가 없다, 그래서 마을이 필요하다&rsquo;</a>는 기고입니다. 스물다섯 명이 2박 3일 동안 한자리에 모여 서로의 화면을 보며 AI를 배웠습니다. 열에 일곱은 쉰 살 이상이었습니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">21</text>
<text class="lb" x="140" y="59" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="45" width="204.8" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="362.8" y="59">10</text>
<text class="lb" x="140" y="89" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="75" width="184.3" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="342.3" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="105" width="184.3" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="342.3" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="135" width="163.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="321.8" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="165" width="122.9" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="280.9" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">안전·개인정보</text>
<rect x="150" y="195" width="81.9" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="239.9" y="209">4</text>
<text class="lb" x="140" y="239" text-anchor="end">격차·형평</text>
<rect x="150" y="225" width="61.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="219.4" y="239">3</text>
</svg>
      <p style="margin-top:14px;">이번 주 첫째는 <strong>정책·가이드라인</strong>으로 21건이었습니다. 지난주 15건보다 늘어 두 주 연속 첫째입니다. 교육청의 활용 원칙, 시험 부정행위 대책, 미국 여러 주의 규제 논의가 겹쳤습니다. 기업·직장 AI교육은 9건에서 10건으로 늘어 둘째가 되었습니다. 비율로 가장 크게 늘어난 것은 <strong>교사·리더의 역할</strong>(5건→9건)입니다. 지난주에는 아이 곁에 앉아 줄 사람의 이야기가 적다고 적었는데, 이번 주에는 교사 연수와 사람이 빠진 학교를 다룬 기사가 그 자리를 채웠습니다. 리터러시 제도화(11건→9건), 현장·체험·진로(10건→8건), 사고력·정서·의존 경고(7건→6건), 안전·개인정보(6건→4건), 격차·형평(6건→3건)은 줄었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>출처는 믿으라는 표시가 아니라 열어 보라는 문입니다. 문은 AI가 달아 줄 수 있어도, 여는 손은 사람 곁에서 길러집니다.</strong></p>
      <p>252건 가운데 19건이라는 숫자를 오래 보았습니다. 게을러서만은 아닐 것입니다. 믿을 만해 보이면 우리는 확인을 멈춥니다. 저도 그렇습니다. 그래서 &lsquo;확인하세요&rsquo;라는 말만으로는 부족합니다. 무엇을 알고 싶은지 먼저 정한 사람이라야, 받은 답이 그 물음에 맞는지 열어 볼 이유가 생깁니다. 목표가 있는 사람은 AI에 끌려가지 않고 배움의 주도권을 쥡니다.</p>
      <p>이번 주 가장 마음에 남은 장면은 강원도 태백에서 아버지와 정육점을 꾸리는 한 참가자의 이야기였습니다. 쉬러 왔다던 그분은 옆자리 사람들이 무언가를 만드는 모습을 보다가 처음으로 AI 코딩 도구를 열었고, 이튿날 가게의 온라인 판매 페이지를 직접 만들었습니다. 좋은 강의가 아니라 옆 사람의 화면이 그분의 손을 움직였습니다. 인공지능을 본인의 삶에 직접 가져와서 상황을 개선한 것입니다.</p>
      <p>티움의 <a href="future-academy.html#fa2">제2기 미래아카데미</a>도 그런 자리를 꿈꿉니다. 삶의 기준을 먼저 세우고, 문제를 탐색하고, 해결책을 팀원들과 함께 찾는 12주 과정입니다. 접수는 다음 주 월요일인 12월 28일에 마감합니다. 망설이는 청년이 곁에 있다면 한 번 전해 주시면 고맙겠습니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. AI에게 받은 답 하나를 골라, 거기 달린 출처를 끝까지 열어 보십시오. 가족이 모이는 연말이니 곁에 있는 사람과 함께 열어 보시면 더 좋겠습니다. &ldquo;이 출처, 같이 한번 눌러 볼까?&rdquo; 그 한마디가 가장 짧은 AI 교육입니다.</p>
      <p>한 해 동안 함께 읽어 주셔서 고맙습니다. 새해에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMia0FVX3lxTFBNTHJZQm1DNVc1R25pNjU3TWhGdUM3dmFzV3E4S2xyWDEwTl9kcUY4dEFiamYwYU9LVWdpZFEtRmpkNTBfTFd6QVFGYzJoUU85X0UwcXJ3NzVMeW9zLXh5QlJ1bmpFZ3BuR1o4?oc=5" target="_blank" rel="noopener">먼저 생각·내가 결정·출처 밝히기…강원교육청, AI 활용 6대 원칙 제시</a> <span style="color:#718096;font-size:.86em;">· 프레시안 · 12/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTFBuM25EX0Y5UGJRYkgyaU4tb05HVU45Ui1TZFdPNVdWay1URnJNOEZRemFHcGpQWHp4ZGFaTDRWVkplZ050My1uaER1dHR3NnJZUEVZMWNOM0czVkJWVHBEd0llQ1BBVXBzNEhULQ?oc=5" target="_blank" rel="noopener">부모·자녀가 함께 AI 사용 원칙 정한다… 교육부 청년자문단, 12대 정책 제안</a> <span style="color:#718096;font-size:.86em;">· 베이비뉴스 · 12/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMihAFBVV95cUxQNkZWNmR3SUdqMTdNZnlpWndOQktONjVFUTBua3k1STRUR2NMazI3Y1k2Vm1GV2Y2Q2t0NUozSl81UEJMTVhnNlZlb3lkVHRpdUlDSUhfYTVYUmZfeEo4dWJaTXVFd2o4Vms4UDJHVGJxTmMybXlVYS1MYl9NZGhnSHlIcXQ?oc=5" target="_blank" rel="noopener">영국 학교 3곳 중 1곳만 실질적 AI 정책 보유</a> <span style="color:#718096;font-size:.86em;">· Financial Times · 12/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilgFBVV95cUxPOG9fdWY4QjE3VEVrMDNKd205N3c3LXNINE53N1ZOZkhXQnFEdUJZQjhGSFdwN0FQeEVoel9IX1ZWOEZJNWxsYmpUWl9Xc200M28tbGVRWVlrdm1oZXhYc0l0SHNJazZIV0dtdFJSOEtxanptamRwN2xVUGJZMGFpUWJTR01uY1dwa29VUFl2T3M2LTRIR0E?oc=5" target="_blank" rel="noopener">학교마다 제각각인 AI 정책, 'AI 활용 격차' 키울 위험</a> <span style="color:#718096;font-size:.86em;">· The Boston Globe · 12/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CakdFYmxQTF9nX0hGYlV2aFRYUlB4bjI3ZkZFS09oZDFDZEdZLVdGZk5HemtMX1NrUFJpRjlWMGtPWDBpOVFyRHA1M21jck9wQWFNMExB?oc=5" target="_blank" rel="noopener">AI 조작 뉴스 절반도 못 가려냈다…출처 확인한 비율도 7.5% 그쳐</a> <span style="color:#718096;font-size:.86em;">· 지디넷코리아 · 12/25</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMidkFVX3lxTE1IRUp0VjR6cnA2aHdTNTZXUGx5VnV1OFNacWtXeWZ4elpOblNaODFzS29Nak5Yb3VVak9fZEozSWJTcmpYQmo0M0NKU2I0aUM4N01oeUV2U1VBT1NFUWpQa2stWmpWbE83THBMTl9OODdZeFFNVHfSAWZBVV95cUxPQUJ1NzBhTE9aS0N5UVB0MkhqOFNTNXpqN09jMF82RWpsdi00TnNvY3JlN0NGYnJfSmxCclhWejY3RUZUNFB0dzFDakRrYmhhc0pfQjF1RTdueTlQODNoaEZTTDR0emc?oc=5" target="_blank" rel="noopener">AI 위조로 중고교 출결 조작, 2년간 최소 730건</a> <span style="color:#718096;font-size:.86em;">· 동아일보 · 12/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTE9FeUpodmE3NmdWYVVtSUpPc01scGZFSmZLYmlZU3QySG5JWmNhaHY3M25DeDktY3p0UkNmQ2xKNXNTelRNcUFKQ0hibGxxcEVuUTJJMlM5VFZfSUnSAWBBVV95cUxNbHc0bTNESWFMVE9XbUJOeXhxUzFlUHJjbEFLUzNwVFhwZmpBazcxOXFsVVFST24zQ2dPSGR2ejY3Qkxac2dVTWZtUkVWUGhfbEszR2NiemhydFlNbEoxd00?oc=5" target="_blank" rel="noopener">'내신 AI커닝 대책' 시행했지만…교사 47% "기기 식별 어려워"</a> <span style="color:#718096;font-size:.86em;">· 연합뉴스 · 12/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxONDE0ZGVwRWRrTHFhMHhNb1Z1cmV3bFZYOUFlSzB5MFlmYnBIaVo4eDFWRGlvMF9GU3lhN3lPXzZqWS11eWp6SVU3dlB0Q09aMUhQNmc5TmtEMEg4SkNLZkFubXloTlJYSTFWakN6MmMzaFZMM1JXUmZTam1TQ3VTQkxYd2xzM3RjNTZrWExNWjZEYU92akZXTF9hM3VhM2g5MGc?oc=5" target="_blank" rel="noopener">Anthropic, "AI가 업무·학교에서 사고력을 '갉아먹을' 수 있다" 경고</a> <span style="color:#718096;font-size:.86em;">· Politico · 12/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi0AFBVV95cUxQaFJSVC0wUk1DOU1IM2N4QmZDLXNjTHphdzJUOXB1bjJZa0xqSHUyazFjeFI3N1R6UVgzNmRsNnF0cEZ4NmtvYzhpSFo3eE8yWXdLVlNfSmpIeUFQSGhlRDZtUWJ3YUdkZ3RTUzhzaDF3bnlXMkQ0blZtMl93dFRMVF9Ea0ZfTVM0Nm9NWG9qQ2p5Y3p1MVh1SW5sb3BFcUFxQmVUSHFVQW1TMkJwNHJQZkdlRzAtSjFzYVBTa1U3SUMzdnZBSktrQlRqS041dS1m?oc=5" target="_blank" rel="noopener">졸업생을 채용으로 이끄는 AI 역량은 'AI 사용법'이 아니라 '판단력'</a> <span style="color:#718096;font-size:.86em;">· Poets&amp;Quants · 12/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMingFBVV95cUxNdndwTWRFa1dDa19IZEtJeEFxWWFhNHVaa2tSc0pDbE9OLUstS3lrLXhleWVwWU5OZ1NjTkpVRUVSbkJoaWZRd1dfXzY5aE8zWGdzc0xBSGlRLTNYSFlLMi0zNkhod3ZHbkFfX0VCX0Y1SHpob09Na1prUWxBRm1fX0l4di1PN2R4TWxwaVVzeGhwLTlEQUo0RUlfOFE3Zw?oc=5" target="_blank" rel="noopener">버몬트주 교사들, AI 리터러시 커리큘럼 시범 운영</a> <span style="color:#718096;font-size:.86em;">· Vermont Public · 12/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiwwFBVV95cUxNcVpMb1YwM1d3ZzQ5WW1vRGF4b0RTMHFzejlueG16b3p0Z0tzQUxrX0lJRGhDeDFabFVuYVlQZERhelpWZmR2Y2lXMzRqcXZoOExNX0xuaGhKVE1xaUcydHZBdmNjdXFfZDJ4V3M2dE05ajFjM3NLVzdPN05RZnoxYm1UdExxNkpqbmtteF9ZbWwwNXVwOXJ3RGl3N25DbUtXVi0zbjRDZWJfMS1CTkV1LWpFOFBqNTU2Yi1tMTk5OVc2eFU?oc=5" target="_blank" rel="noopener">딥페이크·사생활·허위정보: 학교는 AI의 위험을 어떻게 가르치나</a> <span style="color:#718096;font-size:.86em;">· The Hechinger Report · 12/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi2wFBVV95cUxQM3ExUDE1QkZPLUtZNUUzTk41TWxjZGxiR0lBOE93dHNUNm5mQUMyalh0c0FMTjEzT0Znc3VwUTdqaGVrOGh4dXRvWEhraXNrMEJUV2UyMW9jbm9WNVFmdDRNejQ4OUFhWWhnX3M3Vmw1bzlhNGc5RGlvSTJUVGxjbFYxN3BFTTRVaDluTEdQNS1RVzlvREdMY0RZTEVjRklWdm1OREVwZjFBbVVUeWNBMlVBRW5BY1ZvbHhTTE5OcU5nQWdXbWVGUWFuRnFVMjRLZHpmRnNxZ0dja3M?oc=5" target="_blank" rel="noopener">캘리포니아, AI 대응 선도하려 했지만 교사 연수는 여전히 '복불복'</a> <span style="color:#718096;font-size:.86em;">· Palo Alto Online · 12/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE82YUllekNSQkFueWR0ektDTV90ZjNrcEZEdTd3MWMtcWYtM1R5Z1ZaZ2dJVUp4bnp6Sk83Ry1TSzVlU3dvZ0NjVWRSc3FxZ296M0ZGMlhORlZ5TGJEZWFfRlZrT1E4VFgxd3c1OEZKUQ?oc=5" target="_blank" rel="noopener">사람이 빠진 'AI 기반' 학교의 민낯</a> <span style="color:#718096;font-size:.86em;">· The Verge · 12/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiiAFBVV95cUxOcldOUnhnaFJsb2FSdEdSdHVGMTB0VEliNnZfX2pkeVdqZ2tXUkhBT0pFYmNwOUl0anJiQWc0eDR0cnI1RVB0TkxCZW9MS2ZvTUNyV3FCQVVCM3A0MlhxUzQ2Tk5wNFNkV0x1clVQMk1tREtybDhNcjlHQjNnZkhVekZCSFVTLXN0?oc=5" target="_blank" rel="noopener">왜 'AI를 끼워넣은' 커리큘럼은 대다수 학생에게 도움이 안 되는가</a> <span style="color:#718096;font-size:.86em;">· EdSurge · 12/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTFBoWHZ5NXNFR3hRUE5keTZRZThNWFJhcl9pdFppZUw1YVNUSU0xX2lfMDZxOXUyRUJVeFRaVTFoNnJUczJqczdKeEotSlp4QQ?oc=5" target="_blank" rel="noopener">[기고] AI에는 교과서가 없다, 그래서 마을이 필요하다</a> <span style="color:#718096;font-size:.86em;">· 디지털포용뉴스 · 12/25</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-51',
    issue:   14,
    period:  '2026-12-14/2026-12-18',
    label:   '2026년 12월 14일 – 18일',
    title:   '제14호 — 끄는 스위치, 곁에 앉는 사람',
    summary: '이번 주 국내외 AI·교육 뉴스 69건. 구글은 학교가 검색의 AI 기능을 끌 수 있게 허용했고, 교육부는 AI 판별 결과만으로 부정행위를 확정하지 않겠다고 윤리원칙에 적었습니다. 그러나 AI 강좌를 열어도 자리는 비어 있었고, 배움이 넓어진 곳에는 곁에 앉은 사람이 있었습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 12월 14일 – 18일 · 티움 위클리 제14호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>지난주에는 미국 학교들이 AI에 브레이크를 밟는 장면을 보았습니다. 이번 주에는 그 브레이크가 손에 쥘 수 있는 스위치가 되었습니다. 구글이 학교가 검색의 AI 기능을 끌 수 있도록 허용하기로 한 것입니다. 한국에서는 교육부가 AI 판별 결과만으로 부정행위를 확정할 수 없다고 윤리원칙에 적었습니다. 끄는 법과 가려내는 기준이 함께 생긴 한 주였습니다. 그런데 다른 쪽에서는 AI 강좌를 열어도 학생이 오지 않는다는 기사가 이어졌습니다. <strong>스위치는 손에 쥐었습니다. 그러면 누가 아이 곁에 앉아 줄까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-51.jpg" alt="일러스트 — 눈 내리는 겨울 저녁 동네 배움터, 빈 의자들이 줄지어 있는 방 한쪽 탁자에서 할머니가 직접 노트북 자판을 누르고, 곁에 앉은 젊은 강사가 미소 지으며 지켜보고 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">빈 의자가 많은 교실에서도, 한 사람이 곁에 앉으면 배움이 시작됩니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>69건</strong>의 기사를 읽었습니다. 국내 34건, 해외 35건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">12/14(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">12/15(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">12/16(수)</text>
<rect x="78" y="88" width="210.9" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="183.4" y="103" text-anchor="middle">6</text>
<rect x="288.9" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="411.9" y="103" text-anchor="middle">7</text>
<text class="lb" x="544.9" y="103">13건</text>
<text class="lb" x="68" y="137" text-anchor="end">12/17(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">12/18(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내는 예산·법제·학부모 현장에서, 해외는 빅테크에 대한 신뢰와 연령별 표준에서 같은 질문을 던졌습니다. AI 교육을 누구를 위해, 어떻게 설계할 것인가.</li>
        <li><strong>화</strong> — AI교육 특구와 법제화, 국가 리터러시 과정은 빠르게 늘었습니다. 그러나 성패는 낮은 참여율과 학부모의 불신을 어떻게 푸느냐에 달려 있었습니다.</li>
        <li><strong>수</strong> — 국내는 예산과 정책이 지자체·학교 단위로 퍼졌습니다. 해외에서는 어떻게 가르치고 어디까지 허용할지를 두고 지침 공백과 차단 논쟁이 함께 벌어졌습니다.</li>
        <li><strong>목</strong> — 국내는 AI 윤리원칙을 다듬었습니다. 해외에서는 구글의 10억 달러 합의로 &lsquo;AI를 강요받지 않을 권리&rsquo;가 새 화두가 되었습니다.</li>
        <li><strong>금</strong> — 국내는 전 연령 AI 교육 보급과 윤리 기준 정비가 함께 속도를 냈습니다. 해외는 AI를 얼마나 쓸지 학교와 학부모가 직접 고르는 논쟁으로 넘어갔습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>구글, 학교에 &lsquo;끄는 스위치&rsquo;를 내주다</strong> — 뉴욕타임스는 <a href="https://news.google.com/rss/articles/CBMigAFBVV95cUxQT1VqZWdhZ3h0NXJCUGlsa0tPRHYzZDZQZ3RVLWJjd216LW92dkctY1FrV1NaTTU0eWFuaDBiSWhtZ3dNdkhGZmFkQUJ4VlRFNmNkNi12dUR5ckNiUXZXSXhJVkZzdmR2M3pBd1Zlbk4wbmcwODJLdXl2bnZ4c3lZNw?oc=5" target="_blank" rel="noopener">구글이 FTC와 10억 달러에 합의하고, 학교가 검색의 AI 기능을 끄거나 거부할 수 있게 허용한다</a>고 보도했습니다. 크리스천사이언스모니터는 이를 <a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxPRThVQW1UdDAwNjBoS0pBdUN5OFdTZGF0eFhPTzJKalBEQ2N1TC1FQWJNQUhVMlRvc3pCUmtMSW5BcEo1NzlETGVmajM4VThFYUZZV21fenZLU1hSN2RXd1JPR05lWUNPdTE0eTZoLVljd2dLdkJzX1kwdGZEVTdwV3VFNFZBM1RjcTJXWlB3M3M0aHU1Q1B3Vg?oc=5" target="_blank" rel="noopener">학교와 학부모가 제동을 건 끝에 얻어 낸 선택권</a>으로 읽었습니다. 앞선 날들의 소식이 이 합의로 이어졌습니다. 월요일에는 <a href="https://news.google.com/rss/articles/CBMiyAFBVV95cUxPcGIyQm5zN3pUUTdfMnJVeVFCWlZGckN2Rkkxdnh2MTVQck5tU1RyYjY2a3h1cnNIUXlETzQ5NE02TEk3dVRIbzVPN0JwbnM0Vi1NUUdIZGdWSS1oWEt2Tld1N2hwTnNmWXVDUkFFanFqc0pzbG02eUczNDlfVWk1MXdIMjhUdWtVZ1VpZ2lOcGJlbTg1LWEzNXpacUptV3puUFhnVGtnb1JrTkFxam1tVTBBRlE4VllON010UnhnRm1XR25hdFFxdg?oc=5" target="_blank" rel="noopener">50개 넘는 교육단체가 구글의 학교 AI 정책이 신뢰를 훼손했다며 변화를 요구</a>했습니다. 화요일에는 <a href="https://news.google.com/rss/articles/CBMigAJBVV95cUxNMmw1THRWTDV5RVVPNG1pQ0NfTVI3Q3daVXI4V2ctWVB5REk0bUJxbG1mbVh4Mmt5ZllxdFd5S0FqZTB6VVFYTzZUQUdraGNHNjRPZURmbVZFZHJDRG9lUVczeFlVN1lkMDRBSHp2NEpYRmxEOERXeFRWbnRKVDhiZERKZmt1Rm1USUs4TmRMR2QtMDZnQVFKZGU1Ujd3YlpuRlNLanc3UGxSaHZGWWFNc0dEMkJOdXBmRmkxM0p6c2lGY2NhUUFSdlZnUkRxUDFkZU1BSE1pUWNtdVh5M3l5SHZZd1Y2NnBnaEdabVBOYzZ0Qnc2VmJSQmVlMzhUZjM2?oc=5" target="_blank" rel="noopener">오클라호마 등 8개 주 학부모들이 구글을 상대로 소송</a>을 냈습니다. 보스턴 공립학교는 <a href="https://news.google.com/rss/articles/CBMijgFBVV95cUxOY0pmNFd4cWZ3UE9EZk9QUG04S1BXNTRaeEFVRlNHSS1mYzhNNmJwamF2d1Z3ZFMzYzBEQnp4NUdCSTZIZW5qZkJhN1lSbWRHbDl2bE5EX05jbEE4SHEzeHo0YW5uZjhTQnZ2NWJYTHQ4UjZHMklSUFNsY1ZLbmFkMWd5THBmc1h6N0QwcmRB?oc=5" target="_blank" rel="noopener">학부모의 우려에 학생 구글 계정의 AI 기능을 차단</a>했고, 뉴욕시 공립학교는 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxPQVFUVERKNGMyTDlwWUQ2Z29SYldYc1pyRHZvZHNFXzhsRFVROWE2T05vZ3lfLUE3Nm5tYWtxbU9fZVhIMUNXWFZ0aktrTHBUNHlFQll2QW94ZGdBbWFUT0tUcElMT1NMb2VkNDM3NkN4ZGYtb3E0eThhVHhsbkZkZEJLM2RSM2d1M3piNThHQWp4QzRDZjJfdl9qM0nSAaIBQVVfeXFMTl9KZ3YzOW9vdV9PcWhjTmV6bDZxTjZZYmRtZmNKdXRaenlXbEhETXZrRXVPdFJFZFNlcUM3WTZwRl9KS3VMWndXZS04NW53Vy1rUlFiWlkyRThhamNiVEg5bEdrOFBGYXFpelNnRUtLN2hLUWxxZjZoekhueHRjLUJ4aVJrNEFqSWtDUnNTVDlJSkxXM043R1lDbFdBME13ZHJ3?oc=5" target="_blank" rel="noopener">중학교까지 AI 사용을 금지</a>하기로 했습니다. 대학생들도 <a href="https://news.google.com/rss/articles/CBMiswFBVV95cUxPUF9KNWtLd1hQQ0doNksxNUtrbXFzeVNvNENOSUZ6UkI1QTJ6RTdycXVUUXZTcGNVZkl3NG92TUdadUt0YUVpZUZWeVdDMXNZb21CaUNRa0E1QUZpVmEwdV9jSGlZRF9qQzFiZVJOWlBTT21VN2FzeVI3enhmMU92NDdCNUNfQ1JXaE5tRTNXS0JBVE5hWWRwa2lKbjVoc0FqRTMwWWZkXzBOTV82UjYxaDRnNA?oc=5" target="_blank" rel="noopener">AI 확산 속도에 제동을 걸자는 성명</a>을 냈습니다. AI를 받을지 말지, 학교와 가정이 스스로 고르는 때가 왔습니다.<br/><br/></li>
        <li><strong>판별기 하나로 학생을 판단하지 않는다</strong> — 교육부는 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1aaF9OVzlVd3FYWmRDZF9vR21YTGdqdWx5Q05MQ3huTFh6WEZyc0VfbEY0bWZGbVpKa25WR05tcHQzZUlqcWRnNkNTVXZtamRlejA0LS1GbXNlUdIBX0FVX3lxTE9WNWE1LUtTYkNUR205b0pQazVtVjlucUY0LWVRUG5qcWpCazl5UGlpY3pxelNPa2dNOWVkWDIwR1p4RERtalpSRkltUG9Demt5X01Hcmg4RU5RSzh5YVM0?oc=5" target="_blank" rel="noopener">교육 분야 AI 윤리원칙을 고치며 &lsquo;AI 판별 결과만으로 부정행위를 확정할 수 없다&rsquo;고 명시</a>했습니다. 개정 시안의 골자는 <a href="https://news.google.com/rss/articles/CBMiQ0FVX3lxTE1RN0ZSSzktUDFtZG5YX3h3SmIzN0hBWm9LckRnNlVvemhPQXJrWVp0R2NGTjRBOGhNdzc5UHFXT0RvclU?oc=5" target="_blank" rel="noopener">인간 중심과 공정성 강화</a>입니다. 규칙은 다른 쪽에서도 단단해졌습니다. <a href="https://news.google.com/rss/articles/CBMickFVX3lxTE1pUVlHanFfYzQ3bnpPNmJIckNEUDhWTmlzcUdBX1gybk40MkN6VjVPTUFKcVM5bUlJMDlQSE5RbzdBSzNrZVk5RDY0cWRjdUVZZ0wzRjJxR1FDaFIyQV9LcTc2LVRxQlpiRnBUVEVfV21uQdIBckFVX3lxTE1pUVlHanFfYzQ3bnpPNmJIckNEUDhWTmlzcUdBX1gybk40MkN6VjVPTUFKcVM5bUlJMDlQSE5RbzdBSzNrZVk5RDY0cWRjdUVZZ0wzRjJxR1FDaFIyQV9LcTc2LVRxQlpiRnBUVEVfV21uQQ?oc=5" target="_blank" rel="noopener">AI 부정행위가 적발되면 수능 응시를 최대 10년 제한하는 법 개정안</a>이 국회를 통과했습니다. 대학별 고사에서는 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE5ranZJM3RBMUlVYUZrZUxhWHRZRU9GZjV2bEZNMFJVUE5rVjRBNXJ3MC1WMnRjOFQwRjd0R285cmhMM29vekVaRGFBVGR5enBaMjRNNVBZZnJaUQ?oc=5" target="_blank" rel="noopener">스마트안경과 초소형 카메라를 쓴 AI 부정행위 4건</a>이 적발되었습니다. 한편 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE5wQUVFOEVkTWx2eUdVd09DaS1SbkNKc3A1TDJLSzh6eUpUWERmQmh6TXpydGtiTGs0NnYtQmNFRmRQaFRJMllRYTdtWGxtbjVWMnNpTWF6dC0tWnVXYWxKeGUyX1FEOTZnTWfSAW9BVV95cUxNQ2JMaFlqaWFlcDVCV2xZMl84VVBCMjVGbTYxcnlWZjQ2Zm9YdnZtUFFrbW51bnlybHdOcnEzcExfa2FxS0NNdHN3TmVRb1dsT2QzY19EUzhIb2h4QUZER05kcTFHcF9hRkxDRDR4eG8?oc=5" target="_blank" rel="noopener">과제에 AI를 쓰라고 하면서 부정행위 대책은 재탕</a>이라는 비판도 나왔습니다. 미국 뉴욕주립대(SUNY)는 <a href="https://news.google.com/rss/articles/CBMisAFBVV95cUxPRGZybHBUbVFyeDVmazVmMV9tU0V3d0tWbEoxRUpxaFNGS19ONENnVGpacGZvSlc0RUJQLUF2MlRCQTB1QmQ5ZVpjZVQ0b0lTNnp4YkpVd0tKZ251bEI1czRpXzB1X25EY192RG5ZQWpxRmhXQ0FYZWpYSy1QNGFGakMxTC1rcDh4bU8xMDF5UzlHQk9TR25CUHllN1VfRVNFUTBrc2lHdVFwSHJ1ZXdWcw?oc=5" target="_blank" rel="noopener">투명성과 사용 규제에 초점을 둔 새 AI 정책</a>을 승인했습니다. 처벌은 무거워지고, 판단은 사람에게 돌아왔습니다. 기계가 의심을 말해도, 마지막 판단은 학생을 아는 사람이 해야 한다는 뜻입니다.<br/><br/></li>
        <li><strong>강좌는 열렸는데, 자리는 비어 있다</strong> — Education Week는 <a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxNWHZ5OFdpTzFxaWVjY3l6MEx2OFBNYVNNc2dTUzdEdGk3R0lSZDJYM0NQbldmMmRyckJoay1kYUZUaDUyU1VwdVU5YmtzZW5fLUpGSmlMVWtPTTZrTGFoOEdOOV94NURvaGczYjRrSjVaSFl2clBLcDVHNjlLR1BwWlVtOHE2clBad0FFYzhrb3lLb0pzZXdiV1dmNy1QbVNTY1I1SWVCVkU4NnZJUExCQUdrYzFfV1AxMEoxekNn?oc=5" target="_blank" rel="noopener">미국 고등학교의 AI·컴퓨터과학 과목은 늘었지만 수강생은 저조하다</a>고 전했습니다. District Administration도 <a href="https://news.google.com/rss/articles/CBMilgFBVV95cUxPOW5EbmRZNVpLVjBnWXQxekxmSWFXM1BtZzAteER3Vm1QaGdhNXV0YmkwYTVGc0RBX2ZsTm1oYVMwdDd0Uk9fWlEzOXFuTWJPLWNDaDB3TjVUTlZzSkdad1l4Q0RtNjZTU1JsZGZoeTh3N3dsR1c0ZmZOYTZ0dUVqQk1kXzg2RzUyVEFtcExJTTRocV9xSEE?oc=5" target="_blank" rel="noopener">AI 강좌는 느는데 학생들은 어디 있느냐</a>고 물었습니다. 국내에서도 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE1tUGJta0loaV9CSThOZE0xVDBRanpORTZIQThtNDFLZVo0MGtpb1U4VnlmSUtmaDRzZEdra2VMT0tHd3ExMzJLbXFfcDJ0aVlvcVVMZnFEeVhhaGpFS01MTS1pOFUzOFRHQWswSw?oc=5" target="_blank" rel="noopener">EBS의 무료 AI 학습 플랫폼 &lsquo;AI이솦&rsquo;의 참여율이 저조하다</a>는 지적이 나왔습니다. 가르칠 사람도 모자랍니다. 켄터키주에서는 <a href="https://news.google.com/rss/articles/CBMi1wFBVV95cUxNeVlsc3lmM3pqZlVyU3ZrblNwSEstRThvVjhHVWJ0b0oydFk3dTUxZ2hSdTZWVUNoZWpyeWgwamVkbUNRRmxIT2tWeFpuUkYxUmJPbS1RSlB0OFF3QVJLNTVLTVRBdndVNkZDMHFjaGdMQTNyQTVFMWJaRjhud25GZTItTHN6U1FJbVpwZldmMlg5U2pYdVZJY2VITWNSWDFOT0MtMll0bzdTWlczSEE1eUd1Q2NJNUVpdFN5N01IVmtDQ01mNXg1d0ZWaWUxSUVOc09Xcy1SWQ?oc=5" target="_blank" rel="noopener">거의 모든 학군에 AI가 있지만, 교사에게 사용 지침을 주는 학군은 4분의 1도 안 됩니다</a>. EBS는 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxQbXowWEZwNS1WQUl5b0tFX1hMMXVZb19BbFhUcDdaVWdlc3VZa3lkd1pLdVJHN3RZUy1ESDhta1VQVWNkNTVHNGZzb0gwX3NtaWpqS25ZclFLOVNPb1pnVmNPeDJPQ1ZTZko2dEFVUC14NjBidHVwRkY3UlhpZHhlTW5rblVneUdWaEFoMUVsaXRhaDVhd29IYi1wcTk?oc=5" target="_blank" rel="noopener">정보 선생님도 없는 학교</a>의 현실을 비췄습니다. 반대로 사람이 곁에 앉은 곳에서는 배움이 넓어졌습니다. 서울AI재단은 <a href="https://news.google.com/rss/articles/CBMiXEFVX3lxTE1IbGhZc1lodDByeEFnTm9scWlTUFl4S2RNWXRTYjAyTkd5MTNmNVN0b3FFQVJOdUpoSVZ2REx6SjlfMm13azZPa1h6RXhqOWNGRHNhZ1M4V1VFOWl0?oc=5" target="_blank" rel="noopener">98세 교육생을 포함해 1만306명에게 AI·디지털 교육</a>을 했습니다. 수원시는 <a href="https://news.google.com/rss/articles/CBMiS0FVX3lxTFBlSW9OcjdjQ01CN2I1cmFFNFV1RkNva3pSb1MzWXVHeDJJQ28tTUo2SENyb0FuSVJ2ZXlZMDhqTXZ1TU55Q25TZEVTQQ?oc=5" target="_blank" rel="noopener">시민 강사인 제1기 &lsquo;AI 티처&rsquo;</a>를 배출했습니다. 문을 여는 일과 곁에 앉는 일은 같은 일이 아니었습니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 69건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">15</text>
<text class="lb" x="140" y="59" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="45" width="315.3" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="473.3" y="59">11</text>
<text class="lb" x="140" y="89" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="75" width="286.7" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="444.7" y="89">10</text>
<text class="lb" x="140" y="119" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="105" width="258.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="416.0" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="135" width="200.7" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="358.7" y="149">7</text>
<text class="lb" x="140" y="179" text-anchor="end">격차·형평</text>
<rect x="150" y="165" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">안전·개인정보</text>
<rect x="150" y="195" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="209">6</text>
<text class="lb" x="140" y="239" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="225" width="143.3" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="301.3" y="239">5</text>
</svg>
      <p style="margin-top:14px;">이번 주 첫째는 다시 <strong>정책·가이드라인</strong>으로 15건이었습니다. 지난주 12건보다 늘어 한 주 만에 첫째 자리로 돌아왔습니다. 윤리원칙 개정, 부정행위 처벌, 교육청의 내년 계획이 겹쳤습니다. 지난주 첫째였던 리터러시 제도화는 13건에서 11건으로 줄어 둘째가 되었습니다. 가장 크게 늘어난 것은 <strong>현장·체험·진로</strong>(6건→10건)입니다. 학부모 특강, 진로체험 기관, 그리고 수강생이 오지 않는 AI 강좌 소식이 여기에 들었습니다. 기업·직장 AI교육은 10건에서 9건, 격차·형평과 안전·개인정보는 각각 7건에서 6건으로 조금 줄었습니다. 사고력·정서·의존 경고는 7건 그대로였고, 교사·리더의 역할은 7건에서 5건으로 줄었습니다. 규칙과 자리는 늘었는데, 그 자리에 앉아 줄 사람의 이야기는 오히려 적었던 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>이번 주 우리는 AI를 끄는 스위치와 AI를 가려내는 기준을 손에 넣었습니다. 그러나 스위치도 기준도 아이 곁에 앉아 주지는 않습니다.</strong></p>
      <p>끌 수 있는 권리는 소중합니다. 학부모와 학교가 오래 요구해 온 것이고, 이번 주에 그 요구가 실제 합의가 되었습니다. 교육부가 판별기만으로 학생을 판단하지 않겠다고 적은 것도 반가운 일입니다. 다만 끄는 것은 시작일 뿐입니다. AI를 끈 교실에서도, 켠 교실에서도 학생은 결국 스스로 묻고 판단하는 법을 배워야 합니다. 그것은 스위치가 가르치지 못합니다. 사람이 가르칩니다.</p>
      <p>이번 주 가장 오래 붙든 기사는 98세 교육생 소식이었습니다. 무료 플랫폼에는 자리가 비어 있는데, 아흔여덟 어르신은 배우는 자리에 나왔습니다. 수원에서는 시민이 시민을 가르치는 강사가 나왔습니다. 좋은 도구가 사람을 모으는 것이 아니라, 곁에 앉는 사람이 사람을 모은다는 것을 다시 생각했습니다.</p>
      <p>티움이 모집 중인 <a href="future-academy.html#fa2">제2기 미래아카데미</a>도 혼자 듣는 강좌가 아닙니다. 기준을 먼저 세우고, 문제를 탐색하고, 해결책을 팀원들과 함께 찾는 12주 과정입니다. 접수는 12월 28일까지입니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 주변에 AI를 어려워하는 한 분 곁에 십 분만 앉아 보십시오. 대신 해 드리지 말고, 그분이 직접 묻게 해 보십시오. 그 십 분이 어떤 강좌보다 오래 남을 수 있습니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMigAFBVV95cUxQT1VqZWdhZ3h0NXJCUGlsa0tPRHYzZDZQZ3RVLWJjd216LW92dkctY1FrV1NaTTU0eWFuaDBiSWhtZ3dNdkhGZmFkQUJ4VlRFNmNkNi12dUR5ckNiUXZXSXhJVkZzdmR2M3pBd1Zlbk4wbmcwODJLdXl2bnZ4c3lZNw?oc=5" target="_blank" rel="noopener">구글, 10억 달러 FTC 합의로 학생들에게 'AI 없는 검색' 허용</a> <span style="color:#718096;font-size:.86em;">· The New York Times · 12/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxPRThVQW1UdDAwNjBoS0pBdUN5OFdTZGF0eFhPTzJKalBEQ2N1TC1FQWJNQUhVMlRvc3pCUmtMSW5BcEo1NzlETGVmajM4VThFYUZZV21fenZLU1hSN2RXd1JPR05lWUNPdTE0eTZoLVljd2dLdkJzX1kwdGZEVTdwV3VFNFZBM1RjcTJXWlB3M3M0aHU1Q1B3Vg?oc=5" target="_blank" rel="noopener">학교·학부모, 구글의 AI 기능에 제동…이제는 선택권</a> <span style="color:#718096;font-size:.86em;">· The Christian Science Monitor · 12/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiyAFBVV95cUxPcGIyQm5zN3pUUTdfMnJVeVFCWlZGckN2Rkkxdnh2MTVQck5tU1RyYjY2a3h1cnNIUXlETzQ5NE02TEk3dVRIbzVPN0JwbnM0Vi1NUUdIZGdWSS1oWEt2Tld1N2hwTnNmWXVDUkFFanFqc0pzbG02eUczNDlfVWk1MXdIMjhUdWtVZ1VpZ2lOcGJlbTg1LWEzNXpacUptV3puUFhnVGtnb1JrTkFxam1tVTBBRlE4VllON010UnhnRm1XR25hdFFxdg?oc=5" target="_blank" rel="noopener">구글 학교 AI 정책, '신뢰 훼손'…50개 이상 교육단체 변화 요구</a> <span style="color:#718096;font-size:.86em;">· Education Week · 12/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMigAJBVV95cUxNMmw1THRWTDV5RVVPNG1pQ0NfTVI3Q3daVXI4V2ctWVB5REk0bUJxbG1mbVh4Mmt5ZllxdFd5S0FqZTB6VVFYTzZUQUdraGNHNjRPZURmbVZFZHJDRG9lUVczeFlVN1lkMDRBSHp2NEpYRmxEOERXeFRWbnRKVDhiZERKZmt1Rm1USUs4TmRMR2QtMDZnQVFKZGU1Ujd3YlpuRlNLanc3UGxSaHZGWWFNc0dEMkJOdXBmRmkxM0p6c2lGY2NhUUFSdlZnUkRxUDFkZU1BSE1pUWNtdVh5M3l5SHZZd1Y2NnBnaEdabVBOYzZ0Qnc2VmJSQmVlMzhUZjM2?oc=5" target="_blank" rel="noopener">오클라호마 등 8개 주 학부모들, 학교 내 AI 놓고 구글 상대 소송</a> <span style="color:#718096;font-size:.86em;">· Duncan Banner · 12/15</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMijgFBVV95cUxOY0pmNFd4cWZ3UE9EZk9QUG04S1BXNTRaeEFVRlNHSS1mYzhNNmJwamF2d1Z3ZFMzYzBEQnp4NUdCSTZIZW5qZkJhN1lSbWRHbDl2bE5EX05jbEE4SHEzeHo0YW5uZjhTQnZ2NWJYTHQ4UjZHMklSUFNsY1ZLbmFkMWd5THBmc1h6N0QwcmRB?oc=5" target="_blank" rel="noopener">보스턴 공립학교, 학부모 우려에 학생 구글 계정 AI 기능 차단</a> <span style="color:#718096;font-size:.86em;">· The Boston Globe · 12/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1aaF9OVzlVd3FYWmRDZF9vR21YTGdqdWx5Q05MQ3huTFh6WEZyc0VfbEY0bWZGbVpKa25WR05tcHQzZUlqcWRnNkNTVXZtamRlejA0LS1GbXNlUdIBX0FVX3lxTE9WNWE1LUtTYkNUR205b0pQazVtVjlucUY0LWVRUG5qcWpCazl5UGlpY3pxelNPa2dNOWVkWDIwR1p4RERtalpSRkltUG9Demt5X01Hcmg4RU5RSzh5YVM0?oc=5" target="_blank" rel="noopener">교육부, AI 윤리원칙 개정…"AI 판별 결과만으로 부정행위 확정 안 돼"</a> <span style="color:#718096;font-size:.86em;">· 경향신문 · 12/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiQ0FVX3lxTE1RN0ZSSzktUDFtZG5YX3h3SmIzN0hBWm9LckRnNlVvemhPQXJrWVp0R2NGTjRBOGhNdzc5UHFXT0RvclU?oc=5" target="_blank" rel="noopener">교육부, 교육분야 AI 윤리원칙 개정안 시안 발표...인간중심·공정성 강화</a> <span style="color:#718096;font-size:.86em;">· IBS뉴스 · 12/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMickFVX3lxTE1pUVlHanFfYzQ3bnpPNmJIckNEUDhWTmlzcUdBX1gybk40MkN6VjVPTUFKcVM5bUlJMDlQSE5RbzdBSzNrZVk5RDY0cWRjdUVZZ0wzRjJxR1FDaFIyQV9LcTc2LVRxQlpiRnBUVEVfV21uQdIBckFVX3lxTE1pUVlHanFfYzQ3bnpPNmJIckNEUDhWTmlzcUdBX1gybk40MkN6VjVPTUFKcVM5bUlJMDlQSE5RbzdBSzNrZVk5RDY0cWRjdUVZZ0wzRjJxR1FDaFIyQV9LcTc2LVRxQlpiRnBUVEVfV21uQQ?oc=5" target="_blank" rel="noopener">교육부 소관 「고등교육법」 개정안 국회 통과…AI 부정행위 수능 최대 10년 응시 제한</a> <span style="color:#718096;font-size:.86em;">· 테크데일리 · 12/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE5wQUVFOEVkTWx2eUdVd09DaS1SbkNKc3A1TDJLSzh6eUpUWERmQmh6TXpydGtiTGs0NnYtQmNFRmRQaFRJMllRYTdtWGxtbjVWMnNpTWF6dC0tWnVXYWxKeGUyX1FEOTZnTWfSAW9BVV95cUxNQ2JMaFlqaWFlcDVCV2xZMl84VVBCMjVGbTYxcnlWZjQ2Zm9YdnZtUFFrbW51bnlybHdOcnEzcExfa2FxS0NNdHN3TmVRb1dsT2QzY19EUzhIb2h4QUZER05kcTFHcF9hRkxDRDR4eG8?oc=5" target="_blank" rel="noopener">AI 쓰라면서… 과제 부정행위 대책은 재탕</a> <span style="color:#718096;font-size:.86em;">· 머니투데이 · 12/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxNWHZ5OFdpTzFxaWVjY3l6MEx2OFBNYVNNc2dTUzdEdGk3R0lSZDJYM0NQbldmMmRyckJoay1kYUZUaDUyU1VwdVU5YmtzZW5fLUpGSmlMVWtPTTZrTGFoOEdOOV94NURvaGczYjRrSjVaSFl2clBLcDVHNjlLR1BwWlVtOHE2clBad0FFYzhrb3lLb0pzZXdiV1dmNy1QbVNTY1I1SWVCVkU4NnZJUExCQUdrYzFfV1AxMEoxekNn?oc=5" target="_blank" rel="noopener">고등학교 AI·컴퓨터과학 과목 늘었지만 수강생은 저조</a> <span style="color:#718096;font-size:.86em;">· Education Week · 12/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE1tUGJta0loaV9CSThOZE0xVDBRanpORTZIQThtNDFLZVo0MGtpb1U4VnlmSUtmaDRzZEdra2VMT0tHd3ExMzJLbXFfcDJ0aVlvcVVMZnFEeVhhaGpFS01MTS1pOFUzOFRHQWswSw?oc=5" target="_blank" rel="noopener">EBS AI이솦, 무료 AI 교실은 열렸는데 왜 아직 아무도 앉지 않는가</a> <span style="color:#718096;font-size:.86em;">· 파이낸스투데이 · 12/15</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi1wFBVV95cUxNeVlsc3lmM3pqZlVyU3ZrblNwSEstRThvVjhHVWJ0b0oydFk3dTUxZ2hSdTZWVUNoZWpyeWgwamVkbUNRRmxIT2tWeFpuUkYxUmJPbS1RSlB0OFF3QVJLNTVLTVRBdndVNkZDMHFjaGdMQTNyQTVFMWJaRjhud25GZTItTHN6U1FJbVpwZldmMlg5U2pYdVZJY2VITWNSWDFOT0MtMll0bzdTWlczSEE1eUd1Q2NJNUVpdFN5N01IVmtDQ01mNXg1d0ZWaWUxSUVOc09Xcy1SWQ?oc=5" target="_blank" rel="noopener">켄터키주 거의 모든 학군에 AI 있지만, 교사에게 사용법 알려주는 곳은 4곳 중 1곳도 안 돼</a> <span style="color:#718096;font-size:.86em;">· Louisville Public Media · 12/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiXEFVX3lxTE1IbGhZc1lodDByeEFnTm9scWlTUFl4S2RNWXRTYjAyTkd5MTNmNVN0b3FFQVJOdUpoSVZ2REx6SjlfMm13azZPa1h6RXhqOWNGRHNhZ1M4V1VFOWl0?oc=5" target="_blank" rel="noopener">서울AI재단, 1만306명에 AI·디지털 교육…98세 교육생도 참여</a> <span style="color:#718096;font-size:.86em;">· 뉴스핌 · 12/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiS0FVX3lxTFBlSW9OcjdjQ01CN2I1cmFFNFV1RkNva3pSb1MzWXVHeDJJQ28tTUo2SENyb0FuSVJ2ZXlZMDhqTXZ1TU55Q25TZEVTQQ?oc=5" target="_blank" rel="noopener">수원특례시, 제1기 AI 티처(시민 강사) 배출…시민 주도 AI 교육 확산</a> <span style="color:#718096;font-size:.86em;">· 더코리아 · 12/18</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-50',
    issue:   13,
    period:  '2026-12-07/2026-12-11',
    label:   '2026년 12월 7일 – 11일',
    title:   '제13호 — 구독권은 나눠 줄 수 있어도',
    summary: '이번 주 국내외 AI·교육 뉴스 69건. 한국은 내년부터 대학생의 AI 구독료를 나라가 내 주기로 했고, 미국에서는 교육청과 학부모, 교사노조가 학교 안의 AI에 제동을 걸었습니다. 문을 넓히든 좁히든, 두 나라 모두 학생들이 AI에게 생각까지 맡긴다는 걱정 앞에 섰습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 12월 7일 – 11일 · 티움 위클리 제13호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>지난주에는 &ldquo;막히면 AI부터 켜요&rdquo;라는 학생들의 말을 붙들었습니다. 이번 주에는 그 AI를 누가 쥐여 주느냐가 뉴스가 되었습니다. 한국에서는 내년부터 정부가 대학생의 AI 구독료를 내 줍니다. 미국에서는 교육청과 학부모, 교사노조가 학교 안의 AI에 제동을 걸었습니다. 한쪽은 문을 넓히고, 한쪽은 문을 좁혔습니다. 그런데 두 나라의 설문과 연구가 같은 곳을 가리켰습니다. 학생들이 AI에게 생각까지 맡기고 있다는 걱정입니다. <strong>구독권은 나라가 나눠 줄 수 있습니다. 그러나 생각하는 힘도 나눠 줄 수 있을까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-50.jpg" alt="일러스트 — 눈 내리는 겨울 저녁 동네 도서관에서 대학생이 노트북을 옆에 두고 공책에 자기 질문을 적고, 곁에 앉은 어른이 귀 기울여 듣고 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">AI는 열어 두되, 내가 묻고 싶은 것은 먼저 공책에 적어 봅니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>69건</strong>의 기사를 읽었습니다. 국내 35건, 해외 34건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">12/7(월)</text>
<rect x="78" y="20" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="35" text-anchor="middle">8</text>
<rect x="359.1" y="20" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="35" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">12/8(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">12/9(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">12/10(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">12/11(금)</text>
<rect x="78" y="156" width="210.9" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="183.4" y="171" text-anchor="middle">6</text>
<rect x="288.9" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="411.9" y="171" text-anchor="middle">7</text>
<text class="lb" x="544.9" y="171">13건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 대학생 AI 구독 지원, 교사 없는 AI 학교, 학부모의 구글 소송이 한날 나왔습니다. 국내외가 같은 질문을 던졌습니다. AI를 가르칠 것인가, AI로 가르칠 것인가.</li>
        <li><strong>화</strong> — 국내는 재정 지원으로 AI 격차를 줄이려 했지만, 부정행위와 공정성 대책은 뒤처졌습니다. 해외에서는 구글의 AI 도입에 학부모와 교육청이 반발했습니다.</li>
        <li><strong>수</strong> — 국내에서는 교육부·지자체·대학이 AI 진로상담과 평가, 리터러시를 빠르게 제도로 만들었습니다. 해외에서는 학부모와 교사의 반발, 그리고 신중론이 함께 커졌습니다.</li>
        <li><strong>목</strong> — 물음이 &lsquo;쓸까 말까&rsquo;에서 &lsquo;누구를 위해, 어떤 기준으로&rsquo;로 옮겨 갔습니다. 학교와 지자체가 기준을 세우는 동안, 학부모와 교사의 불안은 그대로였습니다.</li>
        <li><strong>금</strong> — 청소년부터 40~50대까지, 정책의 무게가 &lsquo;AI를 받아들이기&rsquo;에서 &lsquo;AI를 따져 묻는 힘&rsquo;으로 옮겨 갔습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>AI 구독권을 나라가 나눠 주다</strong> — 동아일보는 <a href="https://news.google.com/rss/articles/CBMidkFVX3lxTFBjcll5RUJkT2wzLTd2bGM0dlI3aU80SGlSNUlTbWpIQzd0QVdBSXc0T2pacUxjdmRqZEFHR0FZYXFacnNod3VVN2VudTR5cmpWTVNKVTFMbzB2ZUsycWs5dVdUb2FxWXNRZTVBVjVNWkVndmJlVnfSAWZBVV95cUxOUXozOWNlMjhFRUJuQVZBTkh3d0FZbV9wYUZxZUZhOFFrSkxXZ3hObkNYZDRaTk5tZmhfQkFZMDNQQjFvUGh3UTA3dFR6cjY0X3JlRWgxNlBJcFdPdG5NdEk0Qm9Lc1E?oc=5" target="_blank" rel="noopener">정부와 대학이 400억 원을 들여 내년 3월부터 대학생의 생성형 AI 구독료를 지원한다</a>고 전했습니다. 교육부는 <a href="https://news.google.com/rss/articles/CBMiSkFVX3lxTE5fMi1vSjVHVXMtUFR5TWVrUm9GWW04WFpDd2ZnNGs5MFp4UThJY1NWUERYT3d1dzhMZWpiZFJuSklmTjl1SVNPMVRn?oc=5" target="_blank" rel="noopener">167개 대학의 &lsquo;공동구독&rsquo;에 200억 원을 투입</a>합니다. 구독료가 실력 격차로 이어지지 않게 하겠다는 것입니다. 고교생에게는 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE1Gdmh4Nnc1X19ycHhLcTJwa1Y0c3lYSjdpQUJ1QndUTWEtSGkzNFpmby1XMzRGWlllSjJrdGdyTERwNlBhYURvWTcxTFBuZw?oc=5" target="_blank" rel="noopener">AI 진로·학업설계 상담 &lsquo;진로쌤&rsquo;</a>이 전국에서 문을 열었습니다. 정부는 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9ybWNfWmdQX3AzcHhScnZvcE54N09zeG1WRTNQZ3BQemRFekV2Tm90X1pkMmhtczAxbUo3c09XMml2X2M4YmhvYmhoM3FJYlZITW1QSmJVdFI4Y1Nra0Eta0JGY0VTYnM?oc=5" target="_blank" rel="noopener">국민 누구나 평생학습 기회를 누리게 하는 &lsquo;평생교육 대전환&rsquo;</a>도 밝혔습니다. 다만 그늘도 함께 보도되었습니다. 서울시는 <a href="https://news.google.com/rss/articles/CBMickFVX3lxTE9HVWdpUFJUSE1Lb3BqZmlmM3NfNFFKYURjOWpRdEJMZTl0T2htUlppMlJKWjhHc0lhRTdDSkcyeHZxR19DbjdPbVNfOHBMSUk2NUpHN1lvR2pjbURjYk9RNDVSMGV1YTRLVlNMeWNHV3FOQdIBckFVX3lxTE9HVWdpUFJUSE1Lb3BqZmlmM3NfNFFKYURjOWpRdEJMZTl0T2htUlppMlJKWjhHc0lhRTdDSkcyeHZxR19DbjdPbVNfOHBMSUk2NUpHN1lvR2pjbURjYk9RNDVSMGV1YTRLVlNMeWNHV3FOQQ?oc=5" target="_blank" rel="noopener">AI 교육센터에 59억 원을 편성하면서 부정행위 대응 예산은 빠뜨렸다</a>는 지적을 받았습니다. 한 기사는 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTFBGSUtMTTdRaGlndTBObjZvM2hHZXZlV2lwcnM0TVJiYWpkaVlnS3ZkNlNSSUhnMUxJZktpLThJXzZXNG1uY3A3TlZHRnVqZw?oc=5" target="_blank" rel="noopener">AI가 편리해질수록 어르신의 디지털 실력은 오히려 더디게 는다</a>는 역설을 다뤘습니다. 도구를 손에 쥐여 주는 일과 그 도구를 다룰 힘을 기르는 일은 같은 일이 아니었습니다.<br/><br/></li>
        <li><strong>미국 학교, 브레이크를 밟다</strong> — 뉴욕시 교육청은 <a href="https://news.google.com/rss/articles/CBMirAFBVV95cUxOVV84b2prYzBnQWc1SzlhVWNWVDFrWVhLYzBPVFhQellhdWhPUU1oVk45U250YVI2UlpmT2IzcTg2OVl6bE8tN0tJaXB4TU5weGt0U1psTXBPMWVVTkdXSzBsMVFXVXQ5N3FzZUVld2hEVkpUNm8za3plWVdjR3M1bUlVU2VwYTZFX1RwVXRlTERUSHpVNVAweVY4Rk5RSVJDV0FtV2xramFvWDgt?oc=5" target="_blank" rel="noopener">구글 검색의 AI 기능을 학교 시스템에서 차단</a>했습니다. LA에서는 <a href="https://news.google.com/rss/articles/CBMilwFBVV95cUxPZzFpOTJJdFlNV0ZjbTZfTXgtYUU4UFhfR0htNWZ0djRWNkptbDFvUzJzRUJlcmRBS20zb2V0QzlKamo4d2lhTC1veVFpa0VfSmxuamh2NjNlZ3A4TWVwbUpVbXFlLUdTR3F3RXhTTWY3dkhFY0xsak9EZXVKU1MxckQtby1vbU84bzU5N2JINUdkWDQ1OGNj?oc=5" target="_blank" rel="noopener">학부모들이 학교 교육 제품에서 제미나이를 완전히 빼 달라는 소송</a>을 냈습니다. 매사추세츠 교사협회는 <a href="https://news.google.com/rss/articles/CBMimgFBVV95cUxPSDhyckpRYS1MeWZ2SklZSG93cFl2WFVKWXR0bXRGcEJNNmpfdjAzQmdzNmdQck1yNml2bVpSSzVLY2NWbkVXM21XakdrNmpQTTRjbmYzcUloTm80bmRjcHVEU2RCZWxWajZBM3VRSjRJRHNmUFQ0N2tPM1pIb25EYlNtT3pkbnpJZUpoWEJsS3JYbHpPMWZOd2NR?oc=5" target="_blank" rel="noopener">학교 안의 AI 사용을 잠시 멈추자</a>고 공식 촉구했습니다. Common Sense Media는 <a href="https://news.google.com/rss/articles/CBMixgFBVV95cUxOcEU1ajdHZDQ5bGcxMVMzU3plM1pRanJfRWthZ3RTczFycmFwWVpRSjhyeGtLdEVWcDRjWEtkVkpranJ1bDZyZ0NjZTlKQllFUEZPbUdqSTRuNjlFSVVuN052MnlJSWUxb2pQdFJlcWVKb3NYaTlBWEFtODR6NFZoaXllcGtkQVN4R1ZfNFlqdDU5NlpWeEZwR0tQQ1BhUVIwSzlMakt3OE1ZZG5rUHdqalBYQms2LTVnWjVkWmlzTUpMYnBReFE?oc=5" target="_blank" rel="noopener">&lsquo;AI 없는 구글 검색&rsquo;을 요구하는 서명 3만6천여 개</a>를 전달했습니다. Education Week는 <a href="https://news.google.com/rss/articles/CBMitAFBVV95cUxPYUc1MkN0N3ZyQ1lRei1RaW1mT3pxbkRzYjFneEc0eldoZlpUekFLVGE3SnJBXzFTdzM5Z0ExZWltbHlpeVNSaEtHWUdhdmxacUpnZUYxa0tDeThBTzZudHpZb3huRGlCOXlQanpzOTlfZVBUUDQ4RGh5dG5WcTJPdXc4bGNIMmJDRDFRaUVZbHBtRXlBYTMtMmFuem9NdHlhOUdzSEN6M3B0YkZUZHAtcXhkRWI?oc=5" target="_blank" rel="noopener">교장들이 &lsquo;멈춰야 할 때&rsquo;를 아는 여섯 가지 교훈</a>을 정리했습니다. 물론 반대 방향도 있습니다. 같은 뉴욕에서 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxQcDkxLTZEM0kwSVhBbFdGVHMzWmY4eHB1SjhOb3RhZ2RQdEE3Ri1BVGg5VHV2UkV5LV8yZjVSNllTcWJWQ2VMU1hXamFhS2h0NWNyVUt2ZmlaS3BaUmwzcEprZmxHdUlTQ0VvLVhvY2dDemkxZDdwR0pOVmtwdkxkRXlIT0FqWlVWaEZwN1ZVT0JMUktndExwNk53Q1Q?oc=5" target="_blank" rel="noopener">한 차터스쿨 재단은 1500만 달러를 AI에 투자</a>합니다. 미국의 물음은 &lsquo;얼마나 빨리&rsquo;가 아니라 &lsquo;어디서 멈출까&rsquo;였습니다.<br/><br/></li>
        <li><strong>생각을 맡기는 아이들, 반박하게 하는 교실</strong> — 뉴욕시 공립학교 설문에서는 <a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxPTmJPMXRWTEtaY3dTSHJ0QUw2bWlxU0VTT2lYMGxjMm43WEgyY0Jtb0MxcW80NjAwd2pNaG9VRDR0QUtDUmxZNDFaU1dUaGtmaF9QM3d1TjloX0J5VkExemd6Y2FHYTZ3LW9oWGxwVUlteWxZYVZZNWNiZ3A5NjFGUWJxVVQzVm9JMzU3MVFDSjJVakx1Y2tuV2hOT0VTWkJyeHc?oc=5" target="_blank" rel="noopener">AI로 생각을 바깥에 맡기는 &lsquo;인지적 아웃소싱&rsquo;에 대한 우려</a>가 드러났습니다. 광주에서는 <a href="https://news.google.com/rss/articles/CBMiXkFVX3lxTE02Rk5OeFF2Y3lTbTVGdXJLVXlKUHlZMVB5bWptYjQ5YXA1UG1GYjhGakMzZk1OODBYYVk3OFJ2NXRXWnJmbnRUWW96QlZhTmFJSEUyLUhhNERlclVUYXc?oc=5" target="_blank" rel="noopener">청소년의 대화형 AI 이용률이 2년 새 63.5%에서 91.9%로</a> 뛰었습니다. 와튼스쿨 보도는 <a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxOc3RuNms4VEVkR2QzQkQ5eDhXM3VuSDZLNWU3dTY2WDQydWxnblZ2UHlEeTRDa3NFamNxUF9FbGNMWndBSUlQTTRoRHJpZTB6d25Rc3hDSEhDeXRzNXRqNUlEWEx0Y1FCeWl6OFNIRVh0dkMzOWxVTmlwOUpNZjNQWkdBNVBpdTFwTUJDdDNhUGFKQ1BU?oc=5" target="_blank" rel="noopener">교사가 수업에 AI를 쓸 때 학생의 학습 동기가 오히려 떨어지는 경향</a>을 전했습니다. 그렇다면 무엇을 해야 할까요? 컬럼비아대의 한 교수는 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBnU0ZIVDRBeHFfRnJZY185ZHBmT004UE94OGI2c1RnaDI3ZGxOdkYxSU5vOFlyWHYzUkZFeUVhdTlmeTBNQXpWTzZETk9rZmdxeGdzbG8zNEJnRHRHakhIVlpOQjZBRjA?oc=5" target="_blank" rel="noopener">학생들에게 AI의 답을 받아 적지 말고 반박하게</a> 했습니다. 유타주 의원들은 <a href="https://news.google.com/rss/articles/CBMirwFBVV95cUxNZkhTeVVEdVpBR0NNY3lDTlUxVzUtMHhLWTR5cnhUMDYxdm9mQ0xlR09LN0ZicGEwV2p0ZmlqMGV0Z1lMNEcxNDExb2JjOWJMS2RFbzFJbl95cHdyS1hQSGI2WDFLZFdqWDlRWFpwX2JydkxzTVFUaWV2aFViZ0p3cHhKSmlZOEZoM3dZbGI3ZjBLcTVMNVlKbXlLa3BNZGhMcHhhSjFZeGUxTURDMmlZ?oc=5" target="_blank" rel="noopener">AI를 접해 본 것과 AI를 배운 것은 다르다</a>고 짚었습니다. 써 본 경험이 곧 판단하는 힘이 되지는 않는다는 뜻입니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 69건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">13</text>
<text class="lb" x="140" y="59" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="45" width="396.9" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="554.9" y="59">12</text>
<text class="lb" x="140" y="89" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="75" width="330.8" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="488.8" y="89">10</text>
<text class="lb" x="140" y="119" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="105" width="231.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="389.5" y="119">7</text>
<text class="lb" x="140" y="149" text-anchor="end">안전·개인정보</text>
<rect x="150" y="135" width="231.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="389.5" y="149">7</text>
<text class="lb" x="140" y="179" text-anchor="end">격차·형평</text>
<rect x="150" y="165" width="231.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="389.5" y="179">7</text>
<text class="lb" x="140" y="209" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="195" width="231.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="389.5" y="209">7</text>
<text class="lb" x="140" y="239" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="225" width="198.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="356.5" y="239">6</text>
</svg>
      <p style="margin-top:14px;">이번 주 첫째는 <strong>리터러시 제도화</strong>로 13건이었습니다. 지난주 10건보다 늘었습니다. 여섯 주 연속 첫째였던 <strong>정책·가이드라인</strong>은 20건에서 12건으로 줄어 둘째가 되었습니다. 가장 크게 늘어난 것은 <strong>기업·직장 AI교육</strong>(4건→10건)입니다. 직장인 실무 교육, 공무원 교육, 신규 채용 대신 재교육을 택한 기업 소식이 이어졌습니다. 격차·형평은 5건에서 7건, 안전·개인정보는 6건에서 7건으로 늘었습니다. 사고력·정서·의존 경고(9건→7건), 교사·리더의 역할(8건→7건), 현장·체험·진로(8건→6건)는 조금 줄었습니다. 규칙을 세우는 이야기보다, 누가 어디서 배우느냐는 이야기가 늘어난 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>나라는 AI를 나눠 줄 수 있고, 학교는 AI를 막을 수 있습니다. 그러나 AI 앞에서 스스로 판단하는 힘은 나눠 주지도, 막아 주지도 못합니다.</strong></p>
      <p>한국과 미국은 이번 주에 정반대로 움직였습니다. 한쪽은 구독권을 나눠 주고, 한쪽은 기능을 껐습니다. 그런데 두 길 모두 같은 숙제를 남깁니다. 구독권을 받은 대학생도, AI가 꺼진 교실의 학생도, 결국 언젠가는 AI 앞에 혼자 앉게 됩니다. 그때 무엇을 묻고, 어디서 의심하고, 어디서 멈출지는 예산이나 차단 목록이 정해 주지 않습니다.</p>
      <p>예를 들어 내년 봄, 같은 구독권을 받은 두 대학생이 있다고 해 봅시다. 한 학생은 과제를 넣고 나온 답을 그대로 냅니다. 다른 학생은 답을 받은 뒤 &ldquo;이 답에서 틀릴 수 있는 곳은 어디인가?&rdquo;를 먼저 적어 봅니다. 같은 도구, 같은 비용입니다. 그러나 한 학기가 지나면 두 사람의 생각은 전혀 다른 자리에 가 있을 것입니다.</p>
      <p>티움이 지금 모집 중인 <a href="future-academy.html#fa2">제2기 미래아카데미</a>도 이 물음에서 시작합니다. 12주 과정의 처음을 &lsquo;기준을 세우다&rsquo;로 열고, AI 시대의 변화를 다루기 전에 변하지 않는 가치부터 함께 붙듭니다. 그래서 지원서에서도 &lsquo;나의 삶의 기준&rsquo;을 묻습니다. 이런 바탕 위에 문제를 탐색하고 해결책을 팀원들과 함께 찾습니다. 도구를 다루는 힘은 결국 기준을 가진 사람에게서 나온다고 믿기 때문입니다. 접수는 12월 28일까지입니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 다음에 AI에게 답을 받으면, 받아 적기 전에 반박 한 줄을 먼저 써 보십시오. &ldquo;이 답이 틀렸다면, 어디서 틀렸을까?&rdquo; 그 한 줄이 AI를 쓰는 사람과 AI에 기대는 사람을 가릅니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMidkFVX3lxTFBjcll5RUJkT2wzLTd2bGM0dlI3aU80SGlSNUlTbWpIQzd0QVdBSXc0T2pacUxjdmRqZEFHR0FZYXFacnNod3VVN2VudTR5cmpWTVNKVTFMbzB2ZUsycWs5dVdUb2FxWXNRZTVBVjVNWkVndmJlVnfSAWZBVV95cUxOUXozOWNlMjhFRUJuQVZBTkh3d0FZbV9wYUZxZUZhOFFrSkxXZ3hObkNYZDRaTk5tZmhfQkFZMDNQQjFvUGh3UTA3dFR6cjY0X3JlRWgxNlBJcFdPdG5NdEk0Qm9Lc1E?oc=5" target="_blank" rel="noopener">대학생들 내년부터 AI 구독 무료… 정부-대학이 400억 지원</a> <span style="color:#718096;font-size:.86em;">· 동아일보 · 12/7</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiSkFVX3lxTE5fMi1vSjVHVXMtUFR5TWVrUm9GWW04WFpDd2ZnNGs5MFp4UThJY1NWUERYT3d1dzhMZWpiZFJuSklmTjl1SVNPMVRn?oc=5" target="_blank" rel="noopener">"AI 구독료가 실력 격차로"… 교육부, 167개 대학 '공동구독'에 200억 원 투입</a> <span style="color:#718096;font-size:.86em;">· 얼리어답터뉴스 · 12/8</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE1Gdmh4Nnc1X19ycHhLcTJwa1Y0c3lYSjdpQUJ1QndUTWEtSGkzNFpmby1XMzRGWlllSjJrdGdyTERwNlBhYURvWTcxTFBuZw?oc=5" target="_blank" rel="noopener">교육부, AI 기반 진로상담 '진로쌤' 개시…학생 맞춤형 학업설계 지원</a> <span style="color:#718096;font-size:.86em;">· 전자신문 · 12/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9ybWNfWmdQX3AzcHhScnZvcE54N09zeG1WRTNQZ3BQemRFekV2Tm90X1pkMmhtczAxbUo3c09XMml2X2M4YmhvYmhoM3FJYlZITW1QSmJVdFI4Y1Nra0Eta0JGY0VTYnM?oc=5" target="_blank" rel="noopener">AI 시대 국민 누구나 평생학습 기회 보장…대한민국 평생교육 대전환 추진</a> <span style="color:#718096;font-size:.86em;">· 인공지능신문 · 12/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMirAFBVV95cUxOVV84b2prYzBnQWc1SzlhVWNWVDFrWVhLYzBPVFhQellhdWhPUU1oVk45U250YVI2UlpmT2IzcTg2OVl6bE8tN0tJaXB4TU5weGt0U1psTXBPMWVVTkdXSzBsMVFXVXQ5N3FzZUVld2hEVkpUNm8za3plWVdjR3M1bUlVU2VwYTZFX1RwVXRlTERUSHpVNVAweVY4Rk5RSVJDV0FtV2xramFvWDgt?oc=5" target="_blank" rel="noopener">뉴욕시 교육청, 구글 검색 AI 기능 학교 시스템에서 차단 — "입장을 분명히 한다"</a> <span style="color:#718096;font-size:.86em;">· The City Reporter · 12/8</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilwFBVV95cUxPZzFpOTJJdFlNV0ZjbTZfTXgtYUU4UFhfR0htNWZ0djRWNkptbDFvUzJzRUJlcmRBS20zb2V0QzlKamo4d2lhTC1veVFpa0VfSmxuamh2NjNlZ3A4TWVwbUpVbXFlLUdTR3F3RXhTTWY3dkhFY0xsak9EZXVKU1MxckQtby1vbU84bzU5N2JINUdkWDQ1OGNj?oc=5" target="_blank" rel="noopener">LAUSD, 구글 AI 도구 제한하자 학부모들은 제미나이 퇴출 소송 제기…반발 확산</a> <span style="color:#718096;font-size:.86em;">· LA Times · 12/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimgFBVV95cUxPSDhyckpRYS1MeWZ2SklZSG93cFl2WFVKWXR0bXRGcEJNNmpfdjAzQmdzNmdQck1yNml2bVpSSzVLY2NWbkVXM21XakdrNmpQTTRjbmYzcUloTm80bmRjcHVEU2RCZWxWajZBM3VRSjRJRHNmUFQ0N2tPM1pIb25EYlNtT3pkbnpJZUpoWEJsS3JYbHpPMWZOd2NR?oc=5" target="_blank" rel="noopener">매사추세츠 교사노조, 학교 내 AI 사용 임시 중단 촉구</a> <span style="color:#718096;font-size:.86em;">· GovTech · 12/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMixgFBVV95cUxOcEU1ajdHZDQ5bGcxMVMzU3plM1pRanJfRWthZ3RTczFycmFwWVpRSjhyeGtLdEVWcDRjWEtkVkpranJ1bDZyZ0NjZTlKQllFUEZPbUdqSTRuNjlFSVVuN052MnlJSWUxb2pQdFJlcWVKb3NYaTlBWEFtODR6NFZoaXllcGtkQVN4R1ZfNFlqdDU5NlpWeEZwR0tQQ1BhUVIwSzlMakt3OE1ZZG5rUHdqalBYQms2LTVnWjVkWmlzTUpMYnBReFE?oc=5" target="_blank" rel="noopener">Common Sense Media, 학교 내 'AI 없는 구글 검색' 요구 서명 3만6천개 전달</a> <span style="color:#718096;font-size:.86em;">· EdTech Innovation Hub · 12/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMitAFBVV95cUxPYUc1MkN0N3ZyQ1lRei1RaW1mT3pxbkRzYjFneEc0eldoZlpUekFLVGE3SnJBXzFTdzM5Z0ExZWltbHlpeVNSaEtHWUdhdmxacUpnZUYxa0tDeThBTzZudHpZb3huRGlCOXlQanpzOTlfZVBUUDQ4RGh5dG5WcTJPdXc4bGNIMmJDRDFRaUVZbHBtRXlBYTMtMmFuem9NdHlhOUdzSEN6M3B0YkZUZHAtcXhkRWI?oc=5" target="_blank" rel="noopener">2026년 학교 속 AI: 교장들이 '멈춰야 할 때'를 아는 6가지 교훈</a> <span style="color:#718096;font-size:.86em;">· Education Week · 12/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxPTmJPMXRWTEtaY3dTSHJ0QUw2bWlxU0VTT2lYMGxjMm43WEgyY0Jtb0MxcW80NjAwd2pNaG9VRDR0QUtDUmxZNDFaU1dUaGtmaF9QM3d1TjloX0J5VkExemd6Y2FHYTZ3LW9oWGxwVUlteWxZYVZZNWNiZ3A5NjFGUWJxVVQzVm9JMzU3MVFDSjJVakx1Y2tuV2hOT0VTWkJyeHc?oc=5" target="_blank" rel="noopener">뉴욕시 교육청 설문, AI로 인한 '인지적 아웃소싱' 우려 확인</a> <span style="color:#718096;font-size:.86em;">· GovTech · 12/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiXkFVX3lxTE02Rk5OeFF2Y3lTbTVGdXJLVXlKUHlZMVB5bWptYjQ5YXA1UG1GYjhGakMzZk1OODBYYVk3OFJ2NXRXWnJmbnRUWW96QlZhTmFJSEUyLUhhNERlclVUYXc?oc=5" target="_blank" rel="noopener">광주 청소년 대화형 AI 이용률 2년 새 63.5%→91.9%…딥페이크 예방 교육 요구 높아</a> <span style="color:#718096;font-size:.86em;">· 피앤피뉴스 · 12/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxOc3RuNms4VEVkR2QzQkQ5eDhXM3VuSDZLNWU3dTY2WDQydWxnblZ2UHlEeTRDa3NFamNxUF9FbGNMWndBSUlQTTRoRHJpZTB6d25Rc3hDSEhDeXRzNXRqNUlEWEx0Y1FCeWl6OFNIRVh0dkMzOWxVTmlwOUpNZjNQWkdBNVBpdTFwTUJDdDNhUGFKQ1BU?oc=5" target="_blank" rel="noopener">교사가 AI를 쓰면 학생의 학습 동기가 떨어진다는 연구 결과</a> <span style="color:#718096;font-size:.86em;">· Knowledge at Wharton · 12/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBnU0ZIVDRBeHFfRnJZY185ZHBmT004UE94OGI2c1RnaDI3ZGxOdkYxSU5vOFlyWHYzUkZFeUVhdTlmeTBNQXpWTzZETk9rZmdxeGdzbG8zNEJnRHRHakhIVlpOQjZBRjA?oc=5" target="_blank" rel="noopener">"AI에 답을 묻지 말고 반박하게 하라"…美 컬럼비아대 교수의 교육 실험</a> <span style="color:#718096;font-size:.86em;">· 뉴스1 · 12/7</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMirwFBVV95cUxNZkhTeVVEdVpBR0NNY3lDTlUxVzUtMHhLWTR5cnhUMDYxdm9mQ0xlR09LN0ZicGEwV2p0ZmlqMGV0Z1lMNEcxNDExb2JjOWJMS2RFbzFJbl95cHdyS1hQSGI2WDFLZFdqWDlRWFpwX2JydkxzTVFUaWV2aFViZ0p3cHhKSmlZOEZoM3dZbGI3ZjBLcTVMNVlKbXlLa3BNZGhMcHhhSjFZeGUxTURDMmlZ?oc=5" target="_blank" rel="noopener">"AI에 노출된 것과 AI 교육은 다르다"—유타주 의원들, AI 정책 방향 논쟁</a> <span style="color:#718096;font-size:.86em;">· KSL · 12/10</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-49',
    issue:   12,
    period:  '2026-11-30/2026-12-04',
    label:   '2026년 11월 30일 – 12월 4일',
    title:   '제12호 — 막히면 AI부터 켜기 전에',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 미국에서는 교육청이 구글의 AI 기능을 막고 학부모들이 소송을 내며 빅테크 앞에 선을 그었고, 영국·텍사스·한국에서는 AI 리터러시가 교육과정과 법, 예산에 담겼습니다. 그 사이에서 “막히면 AI부터 켜요”라는 학생들의 습관이 생각하는 힘을 다시 묻게 했습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 11월 30일 – 12월 4일 · 티움 위클리 제12호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>지난주에는 막는 손과 가르치는 손을 이야기했습니다. 이번 주에는 막는 쪽이 학교와 학부모로 바뀌었습니다. 미국에서는 교육청이 구글의 AI 기능을 끄고, 학부모들이 소송을 냈습니다. 같은 주에 영국과 텍사스, 한국은 AI 리터러시를 교육과정과 법, 예산에 담았습니다. 그런데 닷새 치 기사 가운데 가장 오래 남은 것은 한 기사 제목에 실린 학생들의 말이었습니다. &ldquo;막히면 AI부터 켜요.&rdquo; <strong>누구의 AI를 들일지보다, 막혔을 때 무엇부터 하는지가 더 큰 물음은 아닐까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-49.jpg" alt="일러스트 — 저녁 부엌 식탁에서 숙제에 막힌 중학생 아들 곁에 아빠가 앉아 공책을 가리키고, 덮인 노트북은 옆으로 밀려나 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">노트북은 잠시 덮어 두고, 어디서 막혔는지 먼저 공책에 적어 봅니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 37건, 해외 33건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">11/30(월)</text>
<rect x="78" y="20" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="35" text-anchor="middle">8</text>
<rect x="359.1" y="20" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="35" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">12/1(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">12/2(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">12/3(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">12/4(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내에서는 AI교육 확산 목표와 시험장 부정행위 대책이 함께 나왔습니다. 미국과 영국에서는 학교가 빅테크 AI를 직접 통제하려 했고, AI와 금융사기 대응이 정규 수업에 들어갔습니다.</li>
        <li><strong>화</strong> — 미국·영국·중국이 AI 리터러시를 국가 교육과정에 넣었습니다. 국내에서는 세대와 학교급에 따른 참여 격차가 과제로 떠올랐습니다.</li>
        <li><strong>수</strong> — 국내는 에듀테크 법과 무료 학습 플랫폼 같은 기반을 넓혔습니다. 해외에서는 빅테크 주도의 도입에 학부모·교사가 반발했습니다. 물음은 &lsquo;쓰느냐 마느냐&rsquo;가 아니라 &lsquo;누가, 어떻게 가르치느냐&rsquo;였습니다.</li>
        <li><strong>목</strong> — AI가 학교와 평생학습 현장에 빠르게 스며들었습니다. 정책과 리터러시 교육이 그 속도를 따라가지 못하면서, &lsquo;도입&rsquo;과 &lsquo;생각하는 힘&rsquo; 사이의 긴장이 커졌습니다.</li>
        <li><strong>금</strong> — 한국은 예산과 공공 교육으로 속도를 냈고, 미국·영국은 소송과 개인정보 규칙으로 속도를 조절했습니다. &lsquo;얼마나 빨리&rsquo;보다 &lsquo;무엇을 어떻게&rsquo;가 남았습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>학교가 빅테크 앞에 선을 긋다</strong> — 미국 최대 학구인 LA 교육청은 <a href="https://news.google.com/rss/articles/CBMiugFBVV95cUxPX28yVGlpUUl3UEpZMGJaTDRFbXBWR09uX1diWWotVXFuQ2JOTDlZRVVCUXRtN3FyUUNzczI2SG9sTXZXanlELUZfYU1YTHZ3enQ1NUoyUGU4NmwzNzJYV3l5ZjM0cHF0NHlhMDl2R3gwaWROaHREY3Zrd3BBd2hHd202WnFqWTJwSF9pSThfUk5wRV9TQkdBVC1zc09hbHh6M1BVVHJ5MUdmc2JzQmJ2YUJLaEkzSGJXNHc?oc=5" target="_blank" rel="noopener">학교 기기에서 구글의 AI 기능을 차단하고, 구글 제품 사용 중단까지 검토</a>하고 있습니다. WSJ는 <a href="https://news.google.com/rss/articles/CBMijwFBVV95cUxQUF9YR2RuR2tvRGUxUmJZVG5CQUx1VmxWMDdEYTFTdTBMYUVudVhKdlBCSU93QUVaRTNxa0lodzQtUW1nbVA5QzI2WlFZeDNzc2syOGRuanEta0ktR29sSHRrUW9tXzJCay1YY3FOVEFhZ1h1NVFEX3hxdXRTVlluZjg1U1BiYUVBdUVMWlFUaw?oc=5" target="_blank" rel="noopener">학교에 AI를 보급하려는 구글의 정책이 학부모·교사의 거센 반발에 부딪혔다</a>고 전했습니다. 반발은 법정으로도 갔습니다. <a href="https://news.google.com/rss/articles/CBMikAFBVV95cUxOcy0yQTV3VWlzY1VnY3gza24yWVBXU2dDNFJJSlRxNTdDR0pCaDE3bnVqVnFiUDJOVmYyb2FDazhyS242VmhLVkhvcDMtSnlCTFRMRmx4dHJoTGFqODVuajJUUDItWlRqZDI3bmdMUnJjNUZwektqQVVwelN5bUx6TTVQUnNaUmVYcWU5SDA2Vmo?oc=5" target="_blank" rel="noopener">8개 주 학부모들이 학교의 AI 도입을 두고 구글을 상대로 소송</a>을 냈습니다. 뉴욕시 교육감은 <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQOE1SeVFVdmFTQkR1S1BOZ3RiZXppdV9WX1dITThVZ0ZYZ1JmdFk5M2RJR3ZMeW5sdW53Wkc0S1Rad3FFWlV2aXN2SHNWRWhvYS1jUGtKYVI1cHBHNUJncEFKS01HTG1UdmRiS0FodDhFQWpJM0U1Um84U0txTy1pai0xUi1TSmxwX0hwanItcUwzTUJycmhRUnhaVEM0SUk40gGmAUFVX3lxTFBJbUtnV1Z0NkYyYXZ1YmxYRjRCX2M4N0hWRi1TZm5fdVZQS3E4emwtQ2FTMDBjSzRub3JoZXE5VHNIQTRmNmtURUZ5UENkaEcteU83UnhJYVhVZUUzU2xSZWNtY0VRUmdBVTh3V05LeGp2MG15MUZ0RzFISkhXLXJaaEFSNngyb3FHQ1NoTExBVE9rbTNNcU1QbHlmRW9pUkJzTzZ6VWc?oc=5" target="_blank" rel="noopener">교실용 AI 도구로 구글의 대안</a>을 찾고 있다고 밝혔습니다. Time의 한 글은 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE5kRS1wU1puNl9SdE9aNGMtc3M4TmQ3N1RqaTRkVjRnNlhiMEFtV2szNVRSQ1MtRHc4WkpqREF5YVBZeDM2LW1Kdl9HOWdpVnhZdjcyWkNacjRQWTU1dnhMdzNSd2JPWXprOE1v?oc=5" target="_blank" rel="noopener">교실에 AI가 들어온 만큼 학생 개인정보 규칙도 함께 마련돼야 한다</a>고 썼습니다. 지난주의 물음이 &lsquo;어떻게 막을까&rsquo;였다면, 이번 주의 물음은 &lsquo;누가 정할까&rsquo;였습니다.<br/><br/></li>
        <li><strong>리터러시가 교육과정과 법, 예산이 되다</strong> — 영국은 <a href="https://news.google.com/rss/articles/CBMi0wFBVV95cUxPWC1iUE45WDlBLU5jQXh5YTdETlc1WjFQTzF2VEhoejE4MWFIY3N1OFJiempNQXA3STZTZTNQSkVKa1FJMW5IQ0g1d2xoSS1yTWtpX0RTaHJia0V5Tk1zXzJRREQzMDVWdDdDZVZzTlB2UFRlb2RIM2R2VFJrbndBNU1ybDViTUhsUnE2VGRFbTdEQ1NYWDBOSG9ORV9TbDhFT2FpV3RlRmNNSTl4VDRiZjRRTGVOOFRRVnhvcmRObjh0eDlYeEx5NDlnbUt3YnlzMHV3?oc=5" target="_blank" rel="noopener">국가교육과정을 전면 개편하며 모든 학생에게 AI 리터러시와 확대된 컴퓨팅 GCSE</a>를 가르치기로 했습니다. <a href="https://news.google.com/rss/articles/CBMiuAFBVV95cUxNdzRkOXJIbnpfdjdZVUczWHdmRzk4NEQzLTc2VkJZeHZLVkFGY01TYUE1eEs2YU5WUnk4RlJadlVEVjFSX1dpc1V3c2g5WWFjMm5TdjRfMG4tUUxtaWRJblI5S0RfQlJfSmVLZUlpNnRYNExMMVJkdFgyRFJnRWRSSl9CTWpHM2FlcGJiRlN4N2pyUmxZMEwxd0dzd3R0U3NXSi1WcTBNVGJ5RzFENnBIX2F3RjJaVEp4?oc=5" target="_blank" rel="noopener">AI와 금융사기 대응 수업을 새로 넣고, 과학·지리 일부 내용은 줄입니다</a>. 영국 게이츠헤드·더럼 지역 학생들은 <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBlMngwTzQ4OFRfdmZUQTFzcVRUQUl6ZnNySzJIbm1HeUtSUEU5alVvSEp3MVB1OGYzSnFlNWJxODI4bkFtSE1faUxVNkg1RGNUTUVmeE41d2IzUUU?oc=5" target="_blank" rel="noopener">AI 리터러시 교육을 늘려 달라며 총리실에 청원</a>을 전했습니다. 미국 텍사스에서는 <a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxOOWVXeEl2Zk51bGRjNXRZV0VVanc0UEVFYVNHQkJVdFdrd0JlbTBUeWw5MFh5LWdGMWNSellGU1lPRzFqTUhKR3djbXoyX1RUNDhEU3NzYnhTM3MwRXFQUkY4X0JCRXM5ZG1pMVItT01RLVZ0aWN2SGxmamFoZmg3UU1ncWNRUEZHLUkwZVNKQXpwWS1Y?oc=5" target="_blank" rel="noopener">학교 AI 리터러시 커리큘럼을 법으로 정하자는 법안</a>이 제안되었습니다. 한국 교육부는 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE5LWUI1d3FZMkRJY3FRejN5Rm1kZjNvUzhIdjJsTDhEWUN3ZHpYbDlrUlNXU2VGbVQ3ZXpuVnV0THVldWhoMWh3eWZ1N25yQQ?oc=5" target="_blank" rel="noopener">내년 예산 119조 원 가운데 3조 원을 AI·첨단분야 인재 양성</a>에 쓰기로 확정했습니다. 리터러시는 이제 권고가 아니라 시간표와 법조문, 예산표에 적히고 있습니다.<br/><br/></li>
        <li><strong>&ldquo;막히면 AI부터&rdquo;라는 습관</strong> — 쿠키뉴스는 <a href="https://news.google.com/rss/articles/CBMiY0FVX3lxTFBCX0hhcmlORTRISTZsUmN3NF9HTVJJWjh6bmZCNmQ0VmdicExVamZld21KQVZybDV5LUhmamY2UDhjVDNNSjEyeFF3a2pRUUpUXzlPekZ4UkUxUXpjWnNWUWowZw?oc=5" target="_blank" rel="noopener">문제가 막히면 AI부터 찾는 학생들이 학교 현장에 늘고 있다</a>고 전했습니다. 연합뉴스가 전한 경고는 더 무겁습니다. <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTFA2VmdRMlJaN3NsZGxYQXNxeWFZZGJ5VWNuN055dFFXQWUya3BXTExENWVEUWRiTzg2M3JXd2NCTHFRVDREYklyN0twMnhiZ3VLQ1VtalduQVpHM1dsaUJtadIBYEFVX3lxTFA2VmdRMlJaN3NsZGxYQXNxeWFZZGJ5VWNuN055dFFXQWUya3BXTExENWVEUWRiTzg2M3JXd2NCTHFRVDREYklyN0twMnhiZ3VLQ1VtalduQVpHM1dsaUJtaQ?oc=5" target="_blank" rel="noopener">AI가 지식 전달과 평가 같은 학교의 기능 그 자체를 약화시킬 수 있다</a>는 것입니다. 일상도 다르지 않습니다. 한 칼럼은 <a href="https://news.google.com/rss/articles/CBMiiwFBVV95cUxPWjFGTzY1VjhBel9zQlUzaXlER0xueWZ4eUJUcnY3LWNuRDAyaHRfMHV6ZTRDZ0VtRGt1QU8xaXlmLWx1UDRZVDNkdnh2OFhFM2xuV1lHbUduYngxQ25HUjFKcTc5aXlpcVlXUzhudFk4RVdSRGl1ZWNvb25XQXRWN05iZnFZR2VXc2VR?oc=5" target="_blank" rel="noopener">형제자매가 다툴 때 누가 옳은지 AI에게 물어도 되는지</a>를 물었습니다. 그런가 하면 한 교사는 <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE9WOWxqTDVJWWRKTnZySG9NRGcxSS1vd2JCZnhuWlJ0dW5ZZTM2bll5QWdWSWFFclphRV9WME54ZVMxR2Etb01ONUVjREZ4VE5WNDRGcExn?oc=5" target="_blank" rel="noopener">학생에게는 종이와 펜만 주고, 채점에만 AI를 쓰는 &lsquo;역발상 수업&rsquo;</a>을 열었습니다. 생각은 학생이 하고, 도구는 뒤에서 돕게 한 셈입니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">20</text>
<text class="lb" x="140" y="59" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="45" width="215.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="373.0" y="59">10</text>
<text class="lb" x="140" y="89" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="75" width="193.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="351.5" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="105" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="119">8</text>
<text class="lb" x="140" y="149" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="135" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">안전·개인정보</text>
<rect x="150" y="165" width="129.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="287.0" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">격차·형평</text>
<rect x="150" y="195" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="209">5</text>
<text class="lb" x="140" y="239" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="225" width="86.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="244.0" y="239">4</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 이번에도 <strong>정책·가이드라인</strong>으로 20건이었습니다. 여섯 주 연속 첫째이고, 지난주 16건보다 늘었습니다. 교육과정 개편과 예산, 에듀테크 법 소식이 몰렸습니다. 가장 크게 늘어난 것은 <strong>안전·개인정보</strong>(2건→6건)입니다. 구글을 상대로 한 소송, 교실 개인정보 규칙, 청소년 디지털 안전망 소식이 이어졌습니다. 반대로 <strong>리터러시 제도화</strong>는 13건에서 10건, <strong>사고력·정서·의존 경고</strong>는 11건에서 9건, <strong>교사·리더의 역할</strong>은 11건에서 8건으로 줄었습니다. 현장·체험·진로 8건, 격차·형평 5건, 기업·직장 AI교육 4건은 지난주와 같았습니다. 이번 주에는 &lsquo;무엇을 가르칠까&rsquo;에 더해 &lsquo;무엇을 지킬까&rsquo;가 함께 늘었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>어떤 AI를 들일지는 학교와 나라가 정합니다. 그러나 막혔을 때 무엇부터 할지는 결국 한 사람 한 사람이 정합니다.</strong></p>
      <p>이번 주 뉴스는 대부분 &lsquo;바깥의 문&rsquo; 이야기였습니다. 어느 회사의 AI를 학교에 들일지, 무엇을 교육과정에 적을지, 얼마의 예산을 쓸지입니다. 모두 필요한 일입니다. 그러나 문을 아무리 잘 골라도, 문 앞에 선 사람의 습관은 법으로 정할 수 없습니다. &ldquo;막히면 AI부터 켜요&rdquo;라는 말이 오래 남은 까닭입니다. 막힌 자리는 생각이 자라는 자리이기도 하기 때문입니다.</p>
      <p>예를 들어 집에서 부모님께서 자녀의 숙제를 봐주는데 자녀가 문제를 풀다가 막히는 상황입니다. 한 부모님은 자녀에게 AI를 사용해서 바로 답을 찾으라고 합니다. 다른 부모님은 자녀에게 어느 부분이 막히는지 적어보고, 그 후에 AI를 사용해보라고 합니다. 둘 다 AI를 사용하겠지만, 후자의 자녀는 생각이 자랍니다. 더 나아가, 후자는 AI를 사용하는 기준도 세우게 됩니다.</p>
      <p>지난주 <a href="news.html#news-pyex2026">PYEX 2026 국제포럼</a>에서 들은 바람이 이 질문과 닿아 있습니다. 여러 나라의 학생들은 AI를 &lsquo;배워야 할 과목&rsquo;만이 아니라 자기 지역의 문제를 푸는 &lsquo;도구&rsquo;로 원했습니다. 도구는 쓰는 사람이 먼저 생각할 때 비로소 도구가 됩니다. 티움이 2027년 1월부터 참가 기관들과 함께 다듬어 갈 협력 모델도 이 습관에서 시작해야 한다고 생각합니다. 막힌 자리에서 먼저 생각하고, 그다음에 AI와 함께 푸는 습관입니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 다음에 일이나 공부에서 막히면, AI를 켜기 전에 1분만 공책에 적어 보십시오. &ldquo;나는 어디까지 알고, 어디서 막혔는가?&rdquo; 그 한 줄이 있으면 AI에게 묻는 질문도 달라집니다. 무엇보다, 생각의 주인이 바뀌지 않습니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiugFBVV95cUxPX28yVGlpUUl3UEpZMGJaTDRFbXBWR09uX1diWWotVXFuQ2JOTDlZRVVCUXRtN3FyUUNzczI2SG9sTXZXanlELUZfYU1YTHZ3enQ1NUoyUGU4NmwzNzJYV3l5ZjM0cHF0NHlhMDl2R3gwaWROaHREY3Zrd3BBd2hHd202WnFqWTJwSF9pSThfUk5wRV9TQkdBVC1zc09hbHh6M1BVVHJ5MUdmc2JzQmJ2YUJLaEkzSGJXNHc?oc=5" target="_blank" rel="noopener">LA 교육청, 구글 AI 기능 차단하고 구글 제품 사용 중단까지 검토</a> <span style="color:#718096;font-size:.86em;">· AP News · 11/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMijwFBVV95cUxQUF9YR2RuR2tvRGUxUmJZVG5CQUx1VmxWMDdEYTFTdTBMYUVudVhKdlBCSU93QUVaRTNxa0lodzQtUW1nbVA5QzI2WlFZeDNzc2syOGRuanEta0ktR29sSHRrUW9tXzJCay1YY3FOVEFhZ1h1NVFEX3hxdXRTVlluZjg1U1BiYUVBdUVMWlFUaw?oc=5" target="_blank" rel="noopener">구글의 학교 AI 밀어붙이기, 거센 반발에 부딫히다</a> <span style="color:#718096;font-size:.86em;">· WSJ · 12/2</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMikAFBVV95cUxOcy0yQTV3VWlzY1VnY3gza24yWVBXU2dDNFJJSlRxNTdDR0pCaDE3bnVqVnFiUDJOVmYyb2FDazhyS242VmhLVkhvcDMtSnlCTFRMRmx4dHJoTGFqODVuajJUUDItWlRqZDI3bmdMUnJjNUZwektqQVVwelN5bUx6TTVQUnNaUmVYcWU5SDA2Vmo?oc=5" target="_blank" rel="noopener">미국 8개 주 학부모들, 학교 AI 도입 두고 구글 상대 소송 제기</a> <span style="color:#718096;font-size:.86em;">· Stateline · 12/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQOE1SeVFVdmFTQkR1S1BOZ3RiZXppdV9WX1dITThVZ0ZYZ1JmdFk5M2RJR3ZMeW5sdW53Wkc0S1Rad3FFWlV2aXN2SHNWRWhvYS1jUGtKYVI1cHBHNUJncEFKS01HTG1UdmRiS0FodDhFQWpJM0U1Um84U0txTy1pai0xUi1TSmxwX0hwanItcUwzTUJycmhRUnhaVEM0SUk40gGmAUFVX3lxTFBJbUtnV1Z0NkYyYXZ1YmxYRjRCX2M4N0hWRi1TZm5fdVZQS3E4emwtQ2FTMDBjSzRub3JoZXE5VHNIQTRmNmtURUZ5UENkaEcteU83UnhJYVhVZUUzU2xSZWNtY0VRUmdBVTh3V05LeGp2MG15MUZ0RzFISkhXLXJaaEFSNngyb3FHQ1NoTExBVE9rbTNNcU1QbHlmRW9pUkJzTzZ6VWc?oc=5" target="_blank" rel="noopener">뉴욕시 교육감, 교실 AI 도구로 구글 대안 검토</a> <span style="color:#718096;font-size:.86em;">· ABC7 New York · 12/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE5kRS1wU1puNl9SdE9aNGMtc3M4TmQ3N1RqaTRkVjRnNlhiMEFtV2szNVRSQ1MtRHc4WkpqREF5YVBZeDM2LW1Kdl9HOWdpVnhZdjcyWkNacjRQWTU1dnhMdzNSd2JPWXprOE1v?oc=5" target="_blank" rel="noopener">교실에 AI가 들어온 만큼, 프라이버시 규칙도 함께 마련돼야</a> <span style="color:#718096;font-size:.86em;">· Time Magazine · 12/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi0wFBVV95cUxPWC1iUE45WDlBLU5jQXh5YTdETlc1WjFQTzF2VEhoejE4MWFIY3N1OFJiempNQXA3STZTZTNQSkVKa1FJMW5IQ0g1d2xoSS1yTWtpX0RTaHJia0V5Tk1zXzJRREQzMDVWdDdDZVZzTlB2UFRlb2RIM2R2VFJrbndBNU1ybDViTUhsUnE2VGRFbTdEQ1NYWDBOSG9ORV9TbDhFT2FpV3RlRmNNSTl4VDRiZjRRTGVOOFRRVnhvcmRObjh0eDlYeEx5NDlnbUt3YnlzMHV3?oc=5" target="_blank" rel="noopener">영국, 국가교육과정 전면 개편…AI 리터러시와 확대된 컴퓨팅 GCSE 도입</a> <span style="color:#718096;font-size:.86em;">· EdTech Innovation Hub · 12/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiuAFBVV95cUxNdzRkOXJIbnpfdjdZVUczWHdmRzk4NEQzLTc2VkJZeHZLVkFGY01TYUE1eEs2YU5WUnk4RlJadlVEVjFSX1dpc1V3c2g5WWFjMm5TdjRfMG4tUUxtaWRJblI5S0RfQlJfSmVLZUlpNnRYNExMMVJkdFgyRFJnRWRSSl9CTWpHM2FlcGJiRlN4N2pyUmxZMEwxd0dzd3R0U3NXSi1WcTBNVGJ5RzFENnBIX2F3RjJaVEp4?oc=5" target="_blank" rel="noopener">영국, AI와 금융사기 대응 수업 신설…과학·지리 내용은 축소</a> <span style="color:#718096;font-size:.86em;">· Sky News · 11/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBlMngwTzQ4OFRfdmZUQTFzcVRUQUl6ZnNySzJIbm1HeUtSUEU5alVvSEp3MVB1OGYzSnFlNWJxODI4bkFtSE1faUxVNkg1RGNUTUVmeE41d2IzUUU?oc=5" target="_blank" rel="noopener">게이츠헤드·더럼 학생들, AI 리터러시 확대 요구하며 다우닝가에 청원</a> <span style="color:#718096;font-size:.86em;">· BBC · 11/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxOOWVXeEl2Zk51bGRjNXRZV0VVanc0UEVFYVNHQkJVdFdrd0JlbTBUeWw5MFh5LWdGMWNSellGU1lPRzFqTUhKR3djbXoyX1RUNDhEU3NzYnhTM3MwRXFQUkY4X0JCRXM5ZG1pMVItT01RLVZ0aWN2SGxmamFoZmg3UU1ncWNRUEZHLUkwZVNKQXpwWS1Y?oc=5" target="_blank" rel="noopener">텍사스 주의회, 학교 AI 리터러시 커리큘럼 법제화 제안</a> <span style="color:#718096;font-size:.86em;">· KEYE · 12/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE5LWUI1d3FZMkRJY3FRejN5Rm1kZjNvUzhIdjJsTDhEWUN3ZHpYbDlrUlNXU2VGbVQ3ZXpuVnV0THVldWhoMWh3eWZ1N25yQQ?oc=5" target="_blank" rel="noopener">[825조 슈퍼예산] 교육부 내년 예산 119조 확정…AI·첨단분야 인재 양성에 3조 투입</a> <span style="color:#718096;font-size:.86em;">· 전자신문 · 12/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiY0FVX3lxTFBCX0hhcmlORTRISTZsUmN3NF9HTVJJWjh6bmZCNmQ0VmdicExVamZld21KQVZybDV5LUhmamY2UDhjVDNNSjEyeFF3a2pRUUpUXzlPekZ4UkUxUXpjWnNWUWowZw?oc=5" target="_blank" rel="noopener">"막히면 AI부터 켜요"…학교에 스며든 인공지능, 이대로 괜찮을까</a> <span style="color:#718096;font-size:.86em;">· 쿠키뉴스 · 12/3</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTFA2VmdRMlJaN3NsZGxYQXNxeWFZZGJ5VWNuN055dFFXQWUya3BXTExENWVEUWRiTzg2M3JXd2NCTHFRVDREYklyN0twMnhiZ3VLQ1VtalduQVpHM1dsaUJtadIBYEFVX3lxTFA2VmdRMlJaN3NsZGxYQXNxeWFZZGJ5VWNuN055dFFXQWUya3BXTExENWVEUWRiTzg2M3JXd2NCTHFRVDREYklyN0twMnhiZ3VLQ1VtalduQVpHM1dsaUJtaQ?oc=5" target="_blank" rel="noopener">"AI는 학교의 기능 그 자체를 약화시킨다"</a> <span style="color:#718096;font-size:.86em;">· 연합뉴스 · 12/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiiwFBVV95cUxPWjFGTzY1VjhBel9zQlUzaXlER0xueWZ4eUJUcnY3LWNuRDAyaHRfMHV6ZTRDZ0VtRGt1QU8xaXlmLWx1UDRZVDNkdnh2OFhFM2xuV1lHbUduYngxQ25HUjFKcTc5aXlpcVlXUzhudFk4RVdSRGl1ZWNvb25XQXRWN05iZnFZR2VXc2VR?oc=5" target="_blank" rel="noopener">[최홍규의 AI 리터러시] 형제자매가 다투면 AI에게 누가 옳은지 물어도 될까</a> <span style="color:#718096;font-size:.86em;">· 글로벌이코노믹 · 11/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE9WOWxqTDVJWWRKTnZySG9NRGcxSS1vd2JCZnhuWlJ0dW5ZZTM2bll5QWdWSWFFclphRV9WME54ZVMxR2Etb01ONUVjREZ4VE5WNDRGcExn?oc=5" target="_blank" rel="noopener">학생엔 종이·펜만 주고, 채점은 AI로…어느 교사의 '역발상 수업'</a> <span style="color:#718096;font-size:.86em;">· 중앙일보 · 11/30</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },
  {
    id:      'wk-2026-48',
    issue:   11,
    period:  '2026-11-23/2026-11-27',
    label:   '2026년 11월 23일 – 27일',
    title:   '제11호 — 막는 손, 가르치는 손',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 수능 AI 부정행위 혼선 끝에 교육부 장관이 사의를 밝혔고, 같은 주에 수행평가 AI 허용과 윤리 가이드 배포 소식이 나왔습니다. 대학과 나라 단위의 전교생 AI 교육이 제도로 자리 잡는 가운데, 학부모의 차단 요구와 교사 없는 AI 학교 실험이 함께 나왔습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 11월 23일 – 27일 · 티움 위클리 제11호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>수능이 끝난 다음 주였습니다. 지난주에는 &ldquo;어떻게 막을까&rdquo;가 많았습니다. 이번 주에는 그 물음이 장관의 사의로까지 이어졌습니다. 같은 주에 교육부는 수행평가에서 AI를 일률적으로 막지 않겠다고 했습니다. 한쪽에서는 막고, 다른 쪽에서는 가르치겠다고 합니다. 닷새 치 기사를 다시 읽으며 이런 물음이 남았습니다. <strong>막는 손과 가르치는 손은 같은 사람의 손일 수 있을까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-48.jpg" alt="일러스트 — 저녁 거실 낮은 탁자에서 엄마와 고등학생 딸이 나란히 앉아 공책에 함께 적고, 화면이 꺼진 태블릿이 옆에 놓여 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">태블릿은 잠시 꺼 두고, 언제 쓰고 언제 내려놓을지 곁에 앉아 함께 적어 봅니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 35건, 해외 35건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">11/23(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">11/24(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">11/25(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">11/26(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">11/27(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 수능 AI 부정행위로 교육부 장관이 사의를 밝혔고, 미국에서는 구글의 AI 압박에 교육청들이 반발했습니다. &lsquo;AI를 교육에서 어떻게 다룰 것인가&rsquo;가 나라 밖에서도 함께 물어졌습니다.</li>
        <li><strong>화</strong> — 국내에서는 &lsquo;진흥만 있고 리터러시는 없었다&rsquo;는 지적이 나왔습니다. 해외는 금지와 교육 사이에서 균형을 찾았습니다.</li>
        <li><strong>수</strong> — 전교생 AI 교육과 &lsquo;교사 없는 AI 학교&rsquo; 같은 실험이 이어졌습니다. 동시에 &lsquo;어디까지 믿고 어디서 멈출지&rsquo;를 묻는 목소리도 커졌습니다.</li>
        <li><strong>목</strong> — 도입은 이미 시작되었습니다. 이제는 부정행위, 격차, 학부모의 불안처럼 &lsquo;도입 이후의 문제&rsquo;가 의제가 되었습니다.</li>
        <li><strong>금</strong> — &ldquo;어떻게 막을까&rdquo;와 &ldquo;어떻게 가르칠까&rdquo;가 같은 날 함께 나왔습니다. 해외에서는 학교의 도입 속도와 학부모·교수진의 불신 사이가 벌어졌습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>막는 일에서 가르치는 일로</strong> — 수능 AI 부정행위 대응을 둘러싼 혼선 속에 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE9XemNNUF84T2Z1a3h0N0hlaXZhbV9CYzZUWE9Vd1M0MGFkZS04bEVIbE5JQWYxRUJSVzR1QzRKZnRYb1ZLS29GeFV2c1VFR3RWVmZZdG5nSTF6UmpLQjk3aE5QSXM5WGtwTmc?oc=5" target="_blank" rel="noopener">교육부 장관이 사의를 표명했습니다</a>. 교육부는 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE4xSFNOZjVEZGxNRHZhclFZVldBUnNDaTJHZlJCWl9fakwwd0g4VFZEVktZX0EwQkdfUWd6ekJ4d3FJQ3oxdEZZbUs2U1BIbUtrbXZfSzZPdWRpbGFKZEVqNDdHeU44UXV0NHc?oc=5" target="_blank" rel="noopener">고교 내신시험에서도 AI 부정행위가 적발되면 전 과목 0점과 퇴학까지 적용</a>하기로 했습니다. 아주경제는 이 일을 두고 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1EUG1UQmRaaDBBVmlJLS1KaE1fZzl1NjRRdXRucnhzY1RrMjVUMXMtcUJDaU13ZWtOY2VaSFZRd0k2UUxwMUx5ZEhYTFV1Y05GVC14QmpqRFh1d9IBWEFVX3lxTFBJZWxEZkVfVGtPWUk5cWhRdEhCNWlPNm8zRkhiRy1wdmtkNzFGYTFzWGJ3X252UXk5U1VmdFBEaE9tSXpFNS11RWZNRnVhNjFrSm1FYk9Zc08?oc=5" target="_blank" rel="noopener">AI 진흥에 치우쳐 리터러시 교육이 비어 있었던 것이 원인</a>이라는 전문가들의 지적을 전했습니다. 그 뒤로 방향이 조금 달라졌습니다. 교육부는 <a href="https://news.google.com/rss/articles/CBMiV0FVX3lxTE1SS0R6U1dDTjVFR2FFczlVc0RSdnJHVFhweFltamo5QzdCNy0zVTZTNDVoV2RqR3hyTzR6ZHg0Q2t1S2NrQjV2UUlXU3NyUWE0cklSR2MzSQ?oc=5" target="_blank" rel="noopener">&lsquo;AI 윤리적 활용 가이드&rsquo;를 12월에 배포</a>하고, <a href="https://news.google.com/rss/articles/CBMiS0FVX3lxTE1WM1V3ZVY5NEF6MmJiU0tYVEljai1kd0IzQnRfclFXbW1yX2lRSFJoQVpMaHFPNlFTcXVZZFRjVzR3bzJTYmpBcTQwUQ?oc=5" target="_blank" rel="noopener">고교 수행평가에서는 AI를 일률적으로 금지하지 않겠다</a>고 했습니다. 막는 규칙과 쓰는 법을 한 주 안에 함께 내놓은 셈입니다.<br/><br/></li>
        <li><strong>&lsquo;전교생 AI&rsquo;는 이제 제도가 됩니다</strong> — <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE1odTZ3TTZOV0JOdHZHZ3JWZVdUSEJuQUhoRkZYeS0wQnlDLXlpdzlRZ1pVUmFmR1hhMzNsQjRmWmN6ZjI1a0hFTFBtZlpHckFCenpzeHNn?oc=5" target="_blank" rel="noopener">서울대는 전공과 상관없이 전교생 AI 교육을 의무화하는 방안</a>을 추진하고 있습니다. 2028년 시행이 목표입니다. <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE9sTWVOS0Fnc294eGp5WjFsd2FHZmZIanNib2h5Sk9jQmxoQVg5UTNoM3VUR08xZUlOWTVXTy11OHBMOWVBeTdYeVFhSDNBblZNUnJfaGFPSnpHbVZoaFhnSNIBeEFVX3lxTE94Y0plaGoxb2h3YkJ0VEFOV3pPY1NCLWtvY21WYWdJZkxSU0kxTEtnTjdodkxjUTd3UWY1UlJfWkxVZVpXMWZjVVE0TllPNXpTeXRfNVplS1p0NHpkOGhPbjQ3cUlDUmhOTkxjT2Q3ZWlqRVllNW5JcA?oc=5" target="_blank" rel="noopener">한세대는 &lsquo;AX 비전 2035&rsquo;를 선포하고 내년부터 전교생 AI교육</a>을 시작합니다. 나라 밖도 같습니다. <a href="https://news.google.com/rss/articles/CBMiXkFVX3lxTE9GNFBRU3JYLTJHaEVCWmN5MlFyNGg0cjRrOE0zTnIyYS0xdGJKRjJXbXg0MXRmZlRvVjg0aF9NMHhyTWZKb1RFbGVvd2F4N3hZWlhabF8xSHAwdXpIU0E?oc=5" target="_blank" rel="noopener">중국은 2030년까지 전체 학생 AI 리터러시라는 국가 목표</a>를 내걸었습니다. 캐나다에서는 <a href="https://news.google.com/rss/articles/CBMi5AFBVV95cUxOTUFMajhla3VPZDRrMDQ0TFpXQUZxVzJ3MnM0VjJ0OEpRRmlmU09DYnM1ckFZTjJxRWFoTGZKRVdHMTE0ZGx4dnd2Y2JNSWlQOVhodXlTUTZvUXprQzRGNnE1WlA5RV83b3VmSjBaQUpQNDljY0JuY3dOVnpBclhjb2pZaGxXd0RCOUdLZDVVU1c3QnNWS2NHVk9HVjM1Ync0SDc5b1RyN0NLODhLTVJPd0NEazlfanZLYXJUVy1JRWIxaHJvcFJzRkc0bVgwVUpXeXQ1aTQzS29ZeGJjbVBLTVE2MHU?oc=5" target="_blank" rel="noopener">기업과 비영리단체가 함께 전국 교실에 AI 리터러시 프로그램</a>을 들였습니다. 미국 노동부도 <a href="https://news.google.com/rss/articles/CBMizwFBVV95cUxObWdxX28tNVFfeGtlcktwdGNWOHhxbXdlWmF3QUhMVXlnUi04WHNmaXlOYlM4TGN1MXJZVWF4MFpPRkFqWWJtbGtCVU9SNVkxVjNSWHZHcUIzZGxqYzREME1MUzRSck5ZWl9VOThmcDU3YzVnb1VZY1lOVHZJb2NORTNlTkowTGg2VVNneHUwcmxUWUF5UE5waS1URUk4dUVRem1ES1lrV2VnVUpqcU13a2laUzU1YkluTUtHZHhPam51SC1ycEpEN1dkMzBCY3M?oc=5" target="_blank" rel="noopener">AI 리터러시 프레임워크</a>를 내놓았습니다. 이제 질문은 &lsquo;가르칠까 말까&rsquo;가 아닙니다. &lsquo;무엇을, 누가 가르칠까&rsquo;입니다.<br/><br/></li>
        <li><strong>멈추자는 목소리와 교사의 자리</strong> — 한 설문에서 <a href="https://news.google.com/rss/articles/CBMirgFBVV95cUxPbW44dlhHTFViZTZ4RlJ6U3NxcU1zSk96Rm9DX3d4UUd0bHNDcmdZeWJMSzFhQnRoM1h0WS1TdkgtWWlSRlVJSjZ2NVdrVXpMRFpPZ1BQdkxmcm9ISGYyQlJDb2g1ZjZZQWdGb2lreTExTjdnZWhMMnVBY0lVcU1UbTVoZ1JERXFhM1MwSWJVVU9iaXdSSWFSaU9Pa2dvWVVZLVVidEo5QWd0anJkLUE?oc=5" target="_blank" rel="noopener">학부모 56%가 학교의 AI 전면 차단을 원한다</a>고 답했습니다. 미국에서는 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxQZWIxdkYwQlNrcVVDLUNlNFVwbzRRaHp0el9jS3JsRGN1MVRIOWU2QW5rUlluT1RwaXdhV3pnU2JtcDAwVEZqZGJMSWY2RV9Edk84Mjh3N3ltTHlBS2hHcVNGWE4xZUhlbnJDZTZZNlFVc2xiX09GMmMxTFhHcmVqeDNhVm9PSFpOaVM1djJ2YXBaa3doYUlMWWJKTV8?oc=5" target="_blank" rel="noopener">구글이 AI 기능을 받지 않으면 검색을 끊겠다고 압박하자 4대 교육청 가운데 3곳이 반발</a>했습니다. 반대편 끝에는 <a href="https://news.google.com/rss/articles/CBMikgFBVV95cUxQRkx3NUd4QWhubDRETHdYM044NjhMX3JiN0VkdnRRdXEzXy1ZblNwUFppODJtazhBUEhhMDZQYUFFTmtGM05JWFhWOVlXOGhzLVRXTmZjVXNvTjFWdW02M1NHTDFWbFJqZXN4YU13T1BmMXY3QkcxZFFxYmYydkF1MmljR1JwbGFCVmZMU1RKdF90dw?oc=5" target="_blank" rel="noopener">교사 없이 AI로만 운영되는 연 7만5천 달러짜리 초등 모델</a>이 LA에 등장했습니다. Education Week의 한 칼럼은 <a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxNSmU4N0dYeUxPekdpcDRjRkhrSHQzd1BTTHlJeVU0dTJvX255a19VU3kwTEtncjVWeGhOanJETXkyRmtlZGlRU2QtelRDX3V1NTZwU1JvNURJN1M5TFdvMGRJcl81MnpQU0t6UmNab25KcGpYYTU0bjVOUXA2NExxYzJvaUpwMEdyY2pMdURFNzlLaW1ad3piWg?oc=5" target="_blank" rel="noopener">AI는 교사를 대체할 것이 아니라 교사를 준비시켜야 한다</a>고 썼습니다. 멈추자는 목소리와 끝까지 가 보자는 실험 사이에서, 교사의 자리가 다시 물어지고 있습니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">16</text>
<text class="lb" x="140" y="59" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="45" width="349.4" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="507.4" y="59">13</text>
<text class="lb" x="140" y="89" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="75" width="295.6" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="453.6" y="89">11</text>
<text class="lb" x="140" y="119" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="105" width="295.6" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="453.6" y="119">11</text>
<text class="lb" x="140" y="149" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="135" width="215.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="373.0" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">격차·형평</text>
<rect x="150" y="165" width="134.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="292.4" y="179">5</text>
<text class="lb" x="140" y="209" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="195" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="209">4</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="53.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="211.8" y="239">2</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 이번에도 <strong>정책·가이드라인</strong>으로 16건이었습니다. 다섯 주 연속 첫째지만, 지난주 20건보다는 줄었습니다. 눈에 띄게 늘어난 것은 <strong>리터러시 제도화</strong>(8건→13건)와 <strong>사고력·정서·의존 경고</strong>(6건→11건)입니다. 대학과 나라 단위의 &lsquo;전교생 AI&rsquo; 소식, 그리고 학부모의 걱정을 다룬 기사가 많았습니다. <strong>교사·리더의 역할</strong>은 11건으로 비슷했습니다. 반대로 <strong>기업·직장 AI교육</strong>은 10건에서 4건으로 줄었습니다. 현장·체험·진로는 9건에서 8건, 격차·형평은 4건에서 5건, 안전·개인정보는 3건에서 2건이었습니다. 이번 주에는 규칙 이야기만큼 &lsquo;무엇을 가르칠까&rsquo;와 &lsquo;무엇이 걱정인가&rsquo;가 함께 늘었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>막는 규칙만으로는 충분하지 않고, 쓰는 법만으로도 충분하지 않습니다. 언제 쓰고 언제 내려놓을지 스스로 판단하고, 그 판단으로 이웃의 문제를 푸는 사람을 길러야 합니다.</strong></p>
      <p>막는 일과 가르치는 일은 서로 반대처럼 보입니다. 그러나 둘은 같은 질문에서 나옵니다. &ldquo;이 사람이 이 도구 앞에서 스스로 판단할 수 있는가?&rdquo;입니다. 판단할 힘이 아직 없으면 막아야 합니다. 판단할 힘을 길러 주려면 가르쳐야 합니다. 그래서 막는 손과 가르치는 손은 같은 사람의 손이어야 합니다.</p>
      <p>예를 들어 저녁 식탁에서 고등학생 자녀가 수행평가 숙제를 꺼냈다고 해 봅시다. 한 집은 &ldquo;AI 쓰지 마&rdquo; 한마디로 끝냅니다. 다른 집은 옆에 앉아 묻습니다. &ldquo;여기서 AI에게 맡겨도 되는 부분은 어디고, 네가 직접 해야 하는 부분은 어디일까?&rdquo; 앞의 집은 오늘 하루를 막습니다. 뒤의 집은 내일의 판단을 기릅니다.</p>
      <p>이번 주 저는 이 질문을 국경 너머의 얼굴들과 함께 나누었습니다. 티움은 11월 22일부터 24일까지 태평양아시아협회와 함께 <a href="news.html#news-pyex2026">PYEX 2026 국제포럼</a>을 주최했습니다. 아시아·아프리카 8개국의 대학·기관 대표들이 서울에 모였습니다. 23일 중앙대학교 서밋에서 저는 &lsquo;PYEX Youth AI Alliance&rsquo;를 제안했습니다. AI 전문가 몇 명을 기르는 대신, 자기 전공에 AI를 활용해 지역과 나라의 문제를 푸는 청년을 함께 기르자는 초안이었습니다. 이어진 공동설계 라운드에서 들은 이야기가 오래 남습니다. 나라마다 문제는 달랐지만 바람은 같았습니다. 학생들은 AI를 &lsquo;배워야 할 과목&rsquo;만이 아니라 자기 지역의 문제를 푸는 &lsquo;도구&rsquo;로 원했습니다. 자기 언어와 문화가 AI 시대에 설 자리를 잃지 않기를 바랐습니다. 24일 국회에서는 참가자들이 &lsquo;국경 없는 청년 AI 교육에 관한 서울 공동선언&rsquo;을 함께 낭독했습니다.</p>
      <p style="margin:22px 0 6px;"><img src="assets/images/news/pyex2026-03.jpg" alt="PYEX 2026 공동설계 그룹 출범 — 중앙대학교 서울 서밋 참가자 단체사진" width="1400" height="787" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">PYEX 2026 공동설계 그룹 출범 — 11월 23일, 중앙대학교 서울 서밋</p>
      <p>그 자리에서 이번 주 뉴스를 다시 읽게 되었습니다. 한국에서는 전교생 AI 교육이 제도가 되고 있습니다. 그런데 그 제도가 길러야 할 사람은 누구일까요? AI를 잘 다루는 사람만으로는 부족합니다. 자기 전공과 자기 동네의 문제 앞에서 AI를 언제 쓰고 언제 내려놓을지 판단하는 사람입니다. 국경을 넘어 다른 나라 청년과 한 팀이 되어 그 문제를 푸는 사람입니다. 그리고 배운 것을 다음 사람에게 다시 가르치는 사람입니다.</p>
      <p>티움은 이런 새로운 형태의 인재를 길러 가려 합니다. 첫걸음은 &lsquo;부담 없는 시작&rsquo;입니다. 2027년 1월부터 석 달 동안 참가 기관들과 매달 온라인으로 만나 협력 모델을 함께 다듬습니다. 티움은 레바논, 폴란드, 네팔에서 청년들과 함께해 온 AI 교육봉사 경험으로 사무국과 교육 운영을 맡습니다. 저녁 식탁에서 곁에 앉아 묻던 그 질문을, 이제 국경 너머의 청년들과 한 팀이 되어 함께 묻겠습니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 함께 사는 사람, 함께 일하는 사람과 마주 앉아 이 질문 하나를 나누어 보십시오. &ldquo;이 일에서 AI에게 맡길 부분은 어디이고, 우리가 직접 할 부분은 어디인가?&rdquo; 답이 금방 나오지 않아도 괜찮습니다. 그 질문을 함께 묻는 자리가 곧 가르치는 자리입니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE9XemNNUF84T2Z1a3h0N0hlaXZhbV9CYzZUWE9Vd1M0MGFkZS04bEVIbE5JQWYxRUJSVzR1QzRKZnRYb1ZLS29GeFV2c1VFR3RWVmZZdG5nSTF6UmpLQjk3aE5QSXM5WGtwTmc?oc=5" target="_blank" rel="noopener">최교진 교육부 장관 사의 표명…AI 부정행위 혼선에 책임</a> <span style="color:#718096;font-size:.86em;">· 주간조선 · 11/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE4xSFNOZjVEZGxNRHZhclFZVldBUnNDaTJHZlJCWl9fakwwd0g4VFZEVktZX0EwQkdfUWd6ekJ4d3FJQ3oxdEZZbUs2U1BIbUtrbXZfSzZPdWRpbGFKZEVqNDdHeU44UXV0NHc?oc=5" target="_blank" rel="noopener">교육부, 내신시험까지 '전 과목 0점·퇴학'…AI 커닝에 초강수</a> <span style="color:#718096;font-size:.86em;">· OBC 뉴스 · 11/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1EUG1UQmRaaDBBVmlJLS1KaE1fZzl1NjRRdXRucnhzY1RrMjVUMXMtcUJDaU13ZWtOY2VaSFZRd0k2UUxwMUx5ZEhYTFV1Y05GVC14QmpqRFh1d9IBWEFVX3lxTFBJZWxEZkVfVGtPWUk5cWhRdEhCNWlPNm8zRkhiRy1wdmtkNzFGYTFzWGJ3X252UXk5U1VmdFBEaE9tSXpFNS11RWZNRnVhNjFrSm1FYk9Zc08?oc=5" target="_blank" rel="noopener">수능·자격시험 AI 커닝, 진흥에 치우쳐…AI 리터러시 정책 부재가 부른 참사</a> <span style="color:#718096;font-size:.86em;">· 아주경제 · 11/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiV0FVX3lxTE1SS0R6U1dDTjVFR2FFczlVc0RSdnJHVFhweFltamo5QzdCNy0zVTZTNDVoV2RqR3hyTzR6ZHg0Q2t1S2NrQjV2UUlXU3NyUWE0cklSR2MzSQ?oc=5" target="_blank" rel="noopener">[단독] 교육부, 'AI 윤리적 활용 가이드' 12월 배포…"교육과정 개편 중간다리"</a> <span style="color:#718096;font-size:.86em;">· 서울신문 · 11/26</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiS0FVX3lxTE1WM1V3ZVY5NEF6MmJiU0tYVEljai1kd0IzQnRfclFXbW1yX2lRSFJoQVpMaHFPNlFTcXVZZFRjVzR3bzJTYmpBcTQwUQ?oc=5" target="_blank" rel="noopener">고교 수행평가 AI 활용 허용…교육부 연내 가이드 보급</a> <span style="color:#718096;font-size:.86em;">· 재경일보 · 11/27</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE1odTZ3TTZOV0JOdHZHZ3JWZVdUSEJuQUhoRkZYeS0wQnlDLXlpdzlRZ1pVUmFmR1hhMzNsQjRmWmN6ZjI1a0hFTFBtZlpHckFCenpzeHNn?oc=5" target="_blank" rel="noopener">서울대, 전교생 'AI 교육' 의무화 추진…2028년부터 시행 목표</a> <span style="color:#718096;font-size:.86em;">· 중앙일보 · 11/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE9sTWVOS0Fnc294eGp5WjFsd2FHZmZIanNib2h5Sk9jQmxoQVg5UTNoM3VUR08xZUlOWTVXTy11OHBMOWVBeTdYeVFhSDNBblZNUnJfaGFPSnpHbVZoaFhnSNIBeEFVX3lxTE94Y0plaGoxb2h3YkJ0VEFOV3pPY1NCLWtvY21WYWdJZkxSU0kxTEtnTjdodkxjUTd3UWY1UlJfWkxVZVpXMWZjVVE0TllPNXpTeXRfNVplS1p0NHpkOGhPbjQ3cUlDUmhOTkxjT2Q3ZWlqRVllNW5JcA?oc=5" target="_blank" rel="noopener">한세대, "AX 비전 2035" 선포…내년부터 전교생 'AI교육'</a> <span style="color:#718096;font-size:.86em;">· 뉴시스 · 11/25</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiXkFVX3lxTE9GNFBRU3JYLTJHaEVCWmN5MlFyNGg0cjRrOE0zTnIyYS0xdGJKRjJXbXg0MXRmZlRvVjg0aF9NMHhyTWZKb1RFbGVvd2F4N3hZWlhabF8xSHAwdXpIU0E?oc=5" target="_blank" rel="noopener">中 2030년까지 전 학생 AI 리터러시 목표 내걸었다</a> <span style="color:#718096;font-size:.86em;">· 스타트업레시피 · 11/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi5AFBVV95cUxOTUFMajhla3VPZDRrMDQ0TFpXQUZxVzJ3MnM0VjJ0OEpRRmlmU09DYnM1ckFZTjJxRWFoTGZKRVdHMTE0ZGx4dnd2Y2JNSWlQOVhodXlTUTZvUXprQzRGNnE1WlA5RV83b3VmSjBaQUpQNDljY0JuY3dOVnpBclhjb2pZaGxXd0RCOUdLZDVVU1c3QnNWS2NHVk9HVjM1Ync0SDc5b1RyN0NLODhLTVJPd0NEazlfanZLYXJUVy1JRWIxaHJvcFJzRkc0bVgwVUpXeXQ1aTQzS29ZeGJjbVBLTVE2MHU?oc=5" target="_blank" rel="noopener">Ampere·Canada Learning Code, 캐나다 전역 교실에 전국 AI 리터러시 이니셔티브 도입</a> <span style="color:#718096;font-size:.86em;">· PR Newswire Canada · 11/25</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMizwFBVV95cUxObWdxX28tNVFfeGtlcktwdGNWOHhxbXdlWmF3QUhMVXlnUi04WHNmaXlOYlM4TGN1MXJZVWF4MFpPRkFqWWJtbGtCVU9SNVkxVjNSWHZHcUIzZGxqYzREME1MUzRSck5ZWl9VOThmcDU3YzVnb1VZY1lOVHZJb2NORTNlTkowTGg2VVNneHUwcmxUWUF5UE5waS1URUk4dUVRem1ES1lrV2VnVUpqcU13a2laUzU1YkluTUtHZHhPam51SC1ycEpEN1dkMzBCY3M?oc=5" target="_blank" rel="noopener">美 노동부 AI 리터러시 프레임워크, 기업 교육 시장을 바꾼다</a> <span style="color:#718096;font-size:.86em;">· AICERTs · 11/27</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMirgFBVV95cUxPbW44dlhHTFViZTZ4RlJ6U3NxcU1zSk96Rm9DX3d4UUd0bHNDcmdZeWJMSzFhQnRoM1h0WS1TdkgtWWlSRlVJSjZ2NVdrVXpMRFpPZ1BQdkxmcm9ISGYyQlJDb2g1ZjZZQWdGb2lreTExTjdnZWhMMnVBY0lVcU1UbTVoZ1JERXFhM1MwSWJVVU9iaXdSSWFSaU9Pa2dvWVVZLVVidEo5QWd0anJkLUE?oc=5" target="_blank" rel="noopener">학부모 56%, 학교 내 AI 전면 차단 원해…누가 들을까</a> <span style="color:#718096;font-size:.86em;">· Christian Post · 11/27</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxQZWIxdkYwQlNrcVVDLUNlNFVwbzRRaHp0el9jS3JsRGN1MVRIOWU2QW5rUlluT1RwaXdhV3pnU2JtcDAwVEZqZGJMSWY2RV9Edk84Mjh3N3ltTHlBS2hHcVNGWE4xZUhlbnJDZTZZNlFVc2xiX09GMmMxTFhHcmVqeDNhVm9PSFpOaVM1djJ2YXBaa3doYUlMWWJKTV8?oc=5" target="_blank" rel="noopener">구글이 "AI 안 받으면 검색 끊는다" 압박…미국 4대 교육청 중 3곳 반발</a> <span style="color:#718096;font-size:.86em;">· Fortune · 11/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMikgFBVV95cUxQRkx3NUd4QWhubDRETHdYM044NjhMX3JiN0VkdnRRdXEzXy1ZblNwUFppODJtazhBUEhhMDZQYUFFTmtGM05JWFhWOVlXOGhzLVRXTmZjVXNvTjFWdW02M1NHTDFWbFJqZXN4YU13T1BmMXY3QkcxZFFxYmYydkF1MmljR1JwbGFCVmZMU1RKdF90dw?oc=5" target="_blank" rel="noopener">교사 없이 AI만: LA에 등장한 연 7만5천 달러짜리 초등교육 모델</a> <span style="color:#718096;font-size:.86em;">· Los Angeles Times · 11/25</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxNSmU4N0dYeUxPekdpcDRjRkhrSHQzd1BTTHlJeVU0dTJvX255a19VU3kwTEtncjVWeGhOanJETXkyRmtlZGlRU2QtelRDX3V1NTZwU1JvNURJN1M5TFdvMGRJcl81MnpQU0t6UmNab25KcGpYYTU0bjVOUXA2NExxYzJvaUpwMEdyY2pMdURFNzlLaW1ad3piWg?oc=5" target="_blank" rel="noopener">AI는 교사를 대체하는 것이 아니라 준비시켜야 한다 [칼럼]</a> <span style="color:#718096;font-size:.86em;">· Education Week · 11/26</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },
  {
    id:      'wk-2026-47',
    issue:   10,
    period:  '2026-11-16/2026-11-20',
    label:   '2026년 11월 16일 – 20일',
    title:   '제10호 — 다 막을 수 없을 때',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 수능에서 AI 안경 부정행위가 실제로 적발되며 평가를 다시 설계하자는 목소리가 커졌고, 미국에서는 학교의 구글 사용과 AI 규칙을 두고 학생·학부모·교사가 직접 목소리를 냈습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 11월 16일 – 20일 · 티움 위클리 제10호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>이번 주는 수능이 있던 주간이었습니다. 시험 전에는 AI 안경을 어떻게 막느냐는 기사가, 시험 뒤에는 실제로 적발되었다는 기사가 나왔습니다. 바다 건너에서는 학교의 검색창과 AI 규칙을 두고 이야기가 이어졌습니다. 닷새 치 기사를 다시 읽으며 한 가지 물음이 남았습니다. <strong>다 막을 수 없다면, 우리는 무엇을 다시 물어야 할까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-47.jpg" alt="일러스트 — 방과 후 교실에서 선생님과 학생 세 명이 한 책상에 둘러앉아 큰 종이에 함께 규칙을 적고, 덮인 노트북이 책상 끝에 놓여 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">노트북은 잠시 덮어 두고, 함께 지킬 규칙을 한 줄씩 같이 적어 갑니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 36건, 해외 34건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">11/16(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">11/17(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">11/18(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">11/19(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">11/20(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 수능장의 AI 안경과 미국 교실의 구글 AI 논쟁이 겹쳤습니다. &lsquo;AI를 어떻게, 왜 쓰는가&rsquo;가 현장의 쟁점이 되었습니다.</li>
        <li><strong>화</strong> — 국내는 AI 커닝을 어떻게 막을지에, 해외는 AI를 학교에 얼마나 들일지 규칙을 만드는 데 마음을 썼습니다.</li>
        <li><strong>수</strong> — 학부모와 학교가 빅테크 의존과 AI 정책을 두고 목소리를 냈습니다. 무게중심이 &lsquo;활용법&rsquo;에서 &lsquo;책임 있는 판단&rsquo;으로 옮겨 갔습니다.</li>
        <li><strong>목</strong> — 입시에서 어르신 교육, 공직사회까지 AI 리터러시가 함께 쓰는 말이 되었습니다. &lsquo;어떻게 믿고, 어떻게 가르칠까&rsquo;가 남았습니다.</li>
        <li><strong>금</strong> — 수능 적발 소식과 해외 학교들의 허용 범위 논쟁이 함께 나왔습니다. &lsquo;금지냐 허용이냐&rsquo;를 넘어 &lsquo;어떻게 가르칠까&rsquo;로 질문이 옮겨 갔습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>막을 수 없다면, 다시 설계해야 합니다</strong> — 국회에서 AI 커닝을 100% 잡아낼 수 있느냐는 질문에 교육부 장관은 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1BNS1lSy1mTnd5c29ULUtWWEZQT3RoQU03UjFleFFtc29Mby0yczctOGZxcm9hQll0OVBNM1hBNXdYRVF1dm55NS16TFNwZE0tY0hBZ2lKRXFyUdIBX0FVX3lxTE12c3dudGREUjdvSkVjRmNOeDlQRTdVdW1aQVl5WVMzX3BFc1J3RGU0MW1wVVEtNElFMmd5R0R1UGo2ckdkaHJlUlZES01ha0ZHR1dvMHdMa2xpbmw2Q0xR?oc=5" target="_blank" rel="noopener">&ldquo;못 할 것 같다&rdquo;고 답했습니다</a>. 수능이 끝난 뒤 교육부는 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE15NFQ0TXB0T1FhNUNtN25MVExjbUVUbl9xS0JsYUdqTlc0VXdaTGVXclhBREtBM3ZMUmZuRjNSWV84N0tFSmV0ejU1TTk4cnZmRFJxZTVvdzBONUFBcmk1atIBeEFVX3lxTE8wdi1fNGFDdW41UHRTX2VLQlI1ZldwdmVDbUdwQUpBbGJWcFVxMzYtMms4SU16WWY3bFBBSGpaOUhIdGNDZmx1b2kxbFJmazNhY09UUFp5MlJ1anVtcWtfbU05QWtqVHJ2MjF3V1V4LVJzdHZMUWVLMg?oc=5" target="_blank" rel="noopener">부정행위자 98명 가운데 5명이 시험 중 AI 안경 등을 썼다</a>고 밝혔습니다. 한겨레는 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9vSGE1bDRqWXZBSHdZZEpJRVA3a0VWZ0F1SGVqRG1GVmlkc3NZdjdJWXYzbVg0U055YnA0eW12SVZxSlRBZzBIcmdCMmRqOTZGelJPMFdoZ1dMbkQwVVV2bnZMTU94VHM?oc=5" target="_blank" rel="noopener">AI 부정행위가 일상이 되었으니 교육과 평가 방식이 달라져야 한다</a>고 썼고, 동아일보 시론은 <a href="https://news.google.com/rss/articles/CBMidkFVX3lxTE12TlpzSTBDT0N4djQzVndOVGxYd3ZtUURuWVJiNnNiQU9zdWFteHdldU11SDl5TElPZGxrVUNiRHNicEVoYW43VGRNN1pEV2VwclI3bmx2OU9QWHdrWG1nWERrcVlZeWM3NldfMXhETFpnakcycFHSAWZBVV95cUxNbVNsazc1dm8zYzZNVzd5ODBYRlNqRFZjaDdZX0VlLTJPc2RYVV85cHRwR3FlN1BPYWlVNnZJdUI4U2xMNlhoT0xaT2FCY0Jpam4wWWRvRE1xdnhmZVg5dkJrUklLV3c?oc=5" target="_blank" rel="noopener">시험과 평가를 다시 설계할 때</a>라고 했습니다. 바다 건너 스탠퍼드에서는 <a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxQWURLc0tJa1hNYmxJcV9zd2xjem9zaEU0TzhiVEM5TmxhYzlURGlwMy1fSUJsZ2RaemZ1c0lYWWhKWElYc0FrMWlKUW80SmxiSjMxcGlOLXV6WEpkZTJuX1lseEVsR0xMZFJxZFhOQVhHbzduQ3paMDVxS2J5NHBXVS1R?oc=5" target="_blank" rel="noopener">다시 펜과 종이로 돌아가는 움직임</a>이 보였습니다. 감시를 늘리는 것만으로는 답이 되지 않습니다. 이 시험이 무엇을 확인하려는 것인지부터 다시 물어야 합니다.<br/><br/></li>
        <li><strong>학교의 검색창은 누가 정합니까</strong> — 세 주째 구글 이야기가 이어졌습니다. AI를 쓰지 않으면 검색도 제한하겠다는 방침에 <a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxOck10bGJHVUFyUGxSNV9qbEVucW1VZXdsdFBXQnF0OXpkNGJTbGNGQ2l5V3hnYTBuaER5eDA4eU13dnMteF9fN3hxdnNPWlVmU25WLTlWbEZCeHE3dV9peXFJY1lCXzdNNVRPNFhqSFhPZXBQdzJvQVN5UVZNMUJ3RnUzalZRQ1cwU3Q0azVXZ1VSWUFTbG9LSE5UZ1pLeU51dE5WZFFzd1cwSTM5MUNJSmp1dDljaU1VeWU4?oc=5" target="_blank" rel="noopener">뉴저지 주지사가 반발</a>했습니다. The Conversation은 이 일을 두고 <a href="https://news.google.com/rss/articles/CBMiqwFBVV95cUxPaC1oQUJxU2hkUVhkTzBNdjVhaTdXT3Y3OG5yWE96ZDZPdElWd0F0cmlyVTRwckprWGwwY2RSZEdGSGVvWk5Ea2lRbEhoN3hXSEVRU0RTOXlpaElUNFJid2RTVFk2VXg1Z2VWaVd4QmtTQmgteDB0Q3NVamVwbVFpOGNYMlo3TXhweDFaQ0pCM0lURWV2YnU2OHFNS1BNTWl1RWtqcDh5V2dwaTQ?oc=5" target="_blank" rel="noopener">학교가 빅테크에 기대는 위험이 드러났다</a>고 분석했습니다. 뉴욕타임스는 <a href="https://news.google.com/rss/articles/CBMingFBVV95cUxNaFZTcW1oQlltWWRFUy1hUzY4ODVqZXFKcl9McGNhUDZqam90WE9YQ3RqclV1czZJOVdKZURXeUxpTkRVM2FONklyQ2ZiS215WTBLTE14RFVZOWY1cnZUQTR5cDVNRlJ3bTVrWkJ5aGdxMG83NURiTjk1V0NLclhVM1NFcWctSVA0bUhad2dMYjg0czFSTk1KVUQyZXZTUQ?oc=5" target="_blank" rel="noopener">미국 여러 교육구가 구글과의 관계를 다시 따져 보고 있다</a>고 전했고, 뉴욕시 교육청은 <a href="https://news.google.com/rss/articles/CBMiywFBVV95cUxQSl9zWlI1OGhZelFCRHV3LXFrS0tqdjFKNG1WZlh1eE11MHJ0cFZhSHVPWURuWHJSUWc4UmQ0SE9xTVduU01SNFBBckRYbGhkRm5NbHAtLWtQYWJCUk5FQ1FDTDMwbkJkV1VCb2hST0JuODRPQ0J6OU80SlhtRWEwZGNNNy1tRGRSbWE3VE1uYThBY3JBTUtYQ2EzR0puMTRVR1dPVDBaLXNXRW9oVkZXWVZmWXBUS2RabFR2WFE3dC0xTmMydTRxYThtWdIB0wFBVV95cUxOQUl0WnZwU2NscXJrWTNzSnhiNkhDcmJWUko3M05MaGpReEVhYUNXT0gzcThIZ3h2YXhSWGRxVGx4V3N0dEpGM1Q2LU13Sko0S3NPenZwaXFkdFJBLS11bXRWTTBDN3NqX2g4OU1TVnRMTEJaamxLSjhOTlpXeGhIM05sR29mcXd6LWxmeDVuczVJdnZKckJSc2FsOTFacU5NT2RpdWdlcnJULTdQOXQwM3dMM1VaejBSOC1NUndhM0otaTBhaUwtQmFRQ3FFRzExSWo4?oc=5" target="_blank" rel="noopener">학교 안 구글 사용 중단까지 검토</a>하고 있습니다. 어떤 도구를 쓸지 고르는 일이 이제 교육의 일이 되었습니다.<br/><br/></li>
        <li><strong>규칙을 정하는 자리에 학생과 학부모가 앉았습니다</strong> — 유타주는 <a href="https://news.google.com/rss/articles/CBMilwFBVV95cUxPMVlJbzJ1b0wzT0pCMDdndUxnMjVod2NtemdiMGRraDc0T1RzVkFGOTR1Tl9CejdzYnp1WS14elpOMkdrQVZ3c2NGRmx2QjdjQVNrVG1WYklQcnd4bUU2N2VsTlFmWl9JWXdCUmpOdXA0RkdBSWFJMmc2TzVXcjgtN084eWRaMWF2ZWFud0M4NUxPM21TVjNB?oc=5" target="_blank" rel="noopener">학생들이 AI 정책을 만드는 데 직접 목소리를 내게</a> 했습니다. 로스앤젤레스 교육구는 <a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxPRm9kaWg5X2dobzRmZGo1LWVYcUo1eE02blhTRW40aXZ0NEJ2a19NWUJYbHJXTUthbWUwcnJfQ0RSRFM0NjZlaDBpcVRFS2dkZTJfdWFXTjNYNTdUZ0FxSGpHWHRRbVhlS3AxendhQk9hMGtrckx6WHFGUEdDbUFSSTkwU0dvTUxMNFdQY0tRYlZlMEo1d1ZjZHU1Zk9uWnN1bnc?oc=5" target="_blank" rel="noopener">AI를 어떻게 쓸지 학부모 의견을 들었습니다</a>. 새라소타에서는 <a href="https://news.google.com/rss/articles/CBMiqAFBVV95cUxQS0lFd29JTmd0N0ptVDYtMGlmZTJ0SnR1c2VnRHI2amR5cHgteTQ4Rkc5ekVHbzBPLUh4dVNHZjR2WlAyNnBLMGxqdC04N01fNFRkbUdLUGFIMDF1Ujh5cnpySGFhRlZzdUdSWGdRY1RPN0xHbWc0VFhIOG8tblJlZjBnbmZ0QnoxcnlkVHNUdEw1YzJlb1lrd0RCYXo3SlJpOWlBQzdqNzI?oc=5" target="_blank" rel="noopener">학생들이 AI의 위험을 먼저 경고했고, 교육구가 새 정책을 채택</a>했습니다. 앤아런델에서는 <a href="https://news.google.com/rss/articles/CBMihgFBVV95cUxNazU1NDViSG9uLWR2UUxqSV93ZnRTUlBJVXNTUDRlWFRfbUpYS3JTbVVXZnk3Y3JwZHVHRldmSmg5YlhCWVF2bUJUa0RaajJMTXpNMjFXSENsRWtfOC02bk5pUnRYcjhQS0tSQmw4TEJ3WGhJazhwek1ZOVp1TmIwYklqbTFSQQ?oc=5" target="_blank" rel="noopener">교사와 학생이 직접 AI 금지를 제안</a>했습니다. 한 분석은 <a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxNTEkxYW9vZjl2c2RXcjZfM1NFT0VpRDNmaUF4OEEyRmZJOXhvSzdHdEptdWVWZTU1VTJjN05pVHhiQll5U1EzZnlfNGJRVzRiVlZJdWZnV2FNcDRsSVhkWWtNd1RBTWUyVi1zeXhVQjNleUl6UXhXRWVpTzJacVBxZGs0NFIyajFWcXZFOGNCcFRvaGN0dnUxQw?oc=5" target="_blank" rel="noopener">AI를 쓰느냐보다 어떻게 쓰느냐가 더 중요하다</a>고 정리했습니다. 위에서 내려온 규칙보다 함께 만든 규칙이 오래갑니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">20</text>
<text class="lb" x="140" y="59" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="45" width="215.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="373.0" y="59">10</text>
<text class="lb" x="140" y="89" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="75" width="215.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="373.0" y="89">10</text>
<text class="lb" x="140" y="119" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="105" width="193.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="351.5" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="135" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="165" width="129.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="287.0" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">격차·형평</text>
<rect x="150" y="195" width="86.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="244.0" y="209">4</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="64.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="222.5" y="239">3</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 이번에도 <strong>정책·가이드라인</strong>으로 20건이었습니다. 네 주 연속 첫째입니다. 눈에 띄는 변화는 둘째 자리입니다. <strong>교사·리더의 역할</strong>과 <strong>기업·직장 AI교육</strong>이 각각 6건에서 10건으로 늘었습니다. 교수와 교사, 공무원과 경영진의 AI 역량을 다룬 기사가 많았습니다. 반대로 <strong>현장·체험·진로</strong>는 12건에서 9건으로, <strong>안전·개인정보</strong>는 6건에서 3건으로 줄었습니다. 리터러시 제도화는 9건에서 8건, 사고력·정서·의존 경고는 7건에서 6건, 격차·형평은 5건에서 4건이었습니다. 이번 주에는 규칙 이야기와 함께 &lsquo;가르치는 사람&rsquo; 이야기가 늘었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>다 막을 수 없는 도구 앞에서, 평가도 도구 선택도 규칙도 결국 &ldquo;교육의 본질- 무엇을 배우게 할 것인가&rdquo;라는 같은 질문으로 돌아옵니다.</strong></p>
      <p>막는 일은 필요합니다. 그러나 막는 것으로 끝나지는 않습니다. 시험장에서 기기를 거두어도, 집에 돌아가면 AI는 다시 손에 있습니다. 그래서 &ldquo;어떻게 막을까?&rdquo;보다 먼저 물을 것이 있습니다. &ldquo;이 공부로 무엇을 길러 주려는가?&rdquo;입니다. 그 답이 분명하면 시험도, 도구도, 규칙도 그 답에 맞추어 다시 짤 수 있습니다.</p>
      <p>예를 들어 한 반에서 AI 사용 규칙을 정한다고 해 봅시다. 한 반은 선생님이 규칙을 정해 알려 줍니다. 다른 반은 학생들과 함께 &ldquo;여기까지는 AI에게 맡기고, 여기부터는 내가 한다&rdquo;를 적어 봅니다. 종이에 적힌 규칙은 비슷해도, 지키는 모습은 다를 것입니다. 함께 정한 규칙에는 &lsquo;왜&rsquo;가 들어 있기 때문입니다.</p>
      <p>티움이 협력하는 <a href="https://talentium.co.kr/aiacademy/" target="_blank" rel="noopener">목회자를 위한 AI 아카데미</a> 1기도 11월 17일 셋째 시간을 마치고, 24일 마지막 시간을 앞두고 있습니다. 저도 강사로 함께하고 있습니다. 매 시간 붙드는 원칙은 같습니다. AI가 만든 결과는 사람이 검토하고 책임진다는 것입니다. 도구를 익히는 시간보다, 그 도구를 왜 그렇게 쓰는지 함께 묻는 시간이 더 오래 남는다고 믿습니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 가정이나 일터에서 함께 지킬 AI 사용 규칙을 한 줄만 적어 보십시오. 혼자 적지 말고, 함께 쓰는 사람과 같이 적어 보십시오. 그 한 줄에 &lsquo;왜&rsquo;가 들어가면, 막지 않아도 지켜집니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1BNS1lSy1mTnd5c29ULUtWWEZQT3RoQU03UjFleFFtc29Mby0yczctOGZxcm9hQll0OVBNM1hBNXdYRVF1dm55NS16TFNwZE0tY0hBZ2lKRXFyUdIBX0FVX3lxTE12c3dudGREUjdvSkVjRmNOeDlQRTdVdW1aQVl5WVMzX3BFc1J3RGU0MW1wVVEtNElFMmd5R0R1UGo2ckdkaHJlUlZES01ha0ZHR1dvMHdMa2xpbmw2Q0xR?oc=5" target="_blank" rel="noopener">“AI 커닝 100% 잡아낼 자신 있나” 묻자 최교진 교육부 장관 “못 할 것 같다”</a> <span style="color:#718096;font-size:.86em;">· 경향신문 · 11/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE15NFQ0TXB0T1FhNUNtN25MVExjbUVUbl9xS0JsYUdqTlc0VXdaTGVXclhBREtBM3ZMUmZuRjNSWV84N0tFSmV0ejU1TTk4cnZmRFJxZTVvdzBONUFBcmk1atIBeEFVX3lxTE8wdi1fNGFDdW41UHRTX2VLQlI1ZldwdmVDbUdwQUpBbGJWcFVxMzYtMms4SU16WWY3bFBBSGpaOUhIdGNDZmx1b2kxbFJmazNhY09UUFp5MlJ1anVtcWtfbU05QWtqVHJ2MjF3V1V4LVJzdHZMUWVLMg?oc=5" target="_blank" rel="noopener">교육부 "부정행위자 98명…5명은 시험 중 AI안경 등 활용"(종합)</a> <span style="color:#718096;font-size:.86em;">· 뉴시스 · 11/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9vSGE1bDRqWXZBSHdZZEpJRVA3a0VWZ0F1SGVqRG1GVmlkc3NZdjdJWXYzbVg0U055YnA0eW12SVZxSlRBZzBIcmdCMmRqOTZGelJPMFdoZ1dMbkQwVVV2bnZMTU94VHM?oc=5" target="_blank" rel="noopener">일상이 된 AI 부정행위…교육·평가 방식 달라져야</a> <span style="color:#718096;font-size:.86em;">· 한겨레 · 11/19</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMidkFVX3lxTE12TlpzSTBDT0N4djQzVndOVGxYd3ZtUURuWVJiNnNiQU9zdWFteHdldU11SDl5TElPZGxrVUNiRHNicEVoYW43VGRNN1pEV2VwclI3bmx2OU9QWHdrWG1nWERrcVlZeWM3NldfMXhETFpnakcycFHSAWZBVV95cUxNbVNsazc1dm8zYzZNVzd5ODBYRlNqRFZjaDdZX0VlLTJPc2RYVV85cHRwR3FlN1BPYWlVNnZJdUI4U2xMNlhoT0xaT2FCY0Jpam4wWWRvRE1xdnhmZVg5dkJrUklLV3c?oc=5" target="_blank" rel="noopener">[동아시론] AI에 흔들린 시험 공화국, 교육과 평가 다시 설계할 때</a> <span style="color:#718096;font-size:.86em;">· 동아일보 · 11/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxQWURLc0tJa1hNYmxJcV9zd2xjem9zaEU0TzhiVEM5TmxhYzlURGlwMy1fSUJsZ2RaemZ1c0lYWWhKWElYc0FrMWlKUW80SmxiSjMxcGlOLXV6WEpkZTJuX1lseEVsR0xMZFJxZFhOQVhHbzduQ3paMDVxS2J5NHBXVS1R?oc=5" target="_blank" rel="noopener">스탠퍼드, 다시 펜과 종이로</a> <span style="color:#718096;font-size:.86em;">· Minding The Campus · 11/19</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxOck10bGJHVUFyUGxSNV9qbEVucW1VZXdsdFBXQnF0OXpkNGJTbGNGQ2l5V3hnYTBuaER5eDA4eU13dnMteF9fN3hxdnNPWlVmU25WLTlWbEZCeHE3dV9peXFJY1lCXzdNNVRPNFhqSFhPZXBQdzJvQVN5UVZNMUJ3RnUzalZRQ1cwU3Q0azVXZ1VSWUFTbG9LSE5UZ1pLeU51dE5WZFFzd1cwSTM5MUNJSmp1dDljaU1VeWU4?oc=5" target="_blank" rel="noopener">구글, 학교에 "AI 안 쓰면 검색도 제한" 방침…뉴저지 주지사 반발</a> <span style="color:#718096;font-size:.86em;">· NJ.com · 11/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiqwFBVV95cUxPaC1oQUJxU2hkUVhkTzBNdjVhaTdXT3Y3OG5yWE96ZDZPdElWd0F0cmlyVTRwckprWGwwY2RSZEdGSGVvWk5Ea2lRbEhoN3hXSEVRU0RTOXlpaElUNFJid2RTVFk2VXg1Z2VWaVd4QmtTQmgteDB0Q3NVamVwbVFpOGNYMlo3TXhweDFaQ0pCM0lURWV2YnU2OHFNS1BNTWl1RWtqcDh5V2dwaTQ?oc=5" target="_blank" rel="noopener">구글의 AI 최후통첩, 학교의 빅테크 종속 위험을 드러내다</a> <span style="color:#718096;font-size:.86em;">· The Conversation · 11/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMingFBVV95cUxNaFZTcW1oQlltWWRFUy1hUzY4ODVqZXFKcl9McGNhUDZqam90WE9YQ3RqclV1czZJOVdKZURXeUxpTkRVM2FONklyQ2ZiS215WTBLTE14RFVZOWY1cnZUQTR5cDVNRlJ3bTVrWkJ5aGdxMG83NURiTjk1V0NLclhVM1NFcWctSVA0bUhad2dMYjg0czFSTk1KVUQyZXZTUQ?oc=5" target="_blank" rel="noopener">미국 교육구들, AI 결합된 구글 검색과의 '관계 재검토' 나서</a> <span style="color:#718096;font-size:.86em;">· The New York Times · 11/19</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiywFBVV95cUxQSl9zWlI1OGhZelFCRHV3LXFrS0tqdjFKNG1WZlh1eE11MHJ0cFZhSHVPWURuWHJSUWc4UmQ0SE9xTVduU01SNFBBckRYbGhkRm5NbHAtLWtQYWJCUk5FQ1FDTDMwbkJkV1VCb2hST0JuODRPQ0J6OU80SlhtRWEwZGNNNy1tRGRSbWE3VE1uYThBY3JBTUtYQ2EzR0puMTRVR1dPVDBaLXNXRW9oVkZXWVZmWXBUS2RabFR2WFE3dC0xTmMydTRxYThtWdIB0wFBVV95cUxOQUl0WnZwU2NscXJrWTNzSnhiNkhDcmJWUko3M05MaGpReEVhYUNXT0gzcThIZ3h2YXhSWGRxVGx4V3N0dEpGM1Q2LU13Sko0S3NPenZwaXFkdFJBLS11bXRWTTBDN3NqX2g4OU1TVnRMTEJaamxLSjhOTlpXeGhIM05sR29mcXd6LWxmeDVuczVJdnZKckJSc2FsOTFacU5NT2RpdWdlcnJULTdQOXQwM3dMM1VaejBSOC1NUndhM0otaTBhaUwtQmFRQ3FFRzExSWo4?oc=5" target="_blank" rel="noopener">뉴욕시 교육청, AI 기능 때문에 학교 내 구글 사용 중단 검토</a> <span style="color:#718096;font-size:.86em;">· NBC New York · 11/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilwFBVV95cUxPMVlJbzJ1b0wzT0pCMDdndUxnMjVod2NtemdiMGRraDc0T1RzVkFGOTR1Tl9CejdzYnp1WS14elpOMkdrQVZ3c2NGRmx2QjdjQVNrVG1WYklQcnd4bUU2N2VsTlFmWl9JWXdCUmpOdXA0RkdBSWFJMmc2TzVXcjgtN084eWRaMWF2ZWFud0M4NUxPM21TVjNB?oc=5" target="_blank" rel="noopener">학생들이 AI 정책에 목소리를 내다…유타주의 실험</a> <span style="color:#718096;font-size:.86em;">· SmartBrief · 11/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxPRm9kaWg5X2dobzRmZGo1LWVYcUo1eE02blhTRW40aXZ0NEJ2a19NWUJYbHJXTUthbWUwcnJfQ0RSRFM0NjZlaDBpcVRFS2dkZTJfdWFXTjNYNTdUZ0FxSGpHWHRRbVhlS3AxendhQk9hMGtrckx6WHFGUEdDbUFSSTkwU0dvTUxMNFdQY0tRYlZlMEo1d1ZjZHU1Zk9uWnN1bnc?oc=5" target="_blank" rel="noopener">LAUSD, AI 활용 방식에 대해 학부모 의견 수렴</a> <span style="color:#718096;font-size:.86em;">· LAist · 11/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiqAFBVV95cUxQS0lFd29JTmd0N0ptVDYtMGlmZTJ0SnR1c2VnRHI2amR5cHgteTQ4Rkc5ekVHbzBPLUh4dVNHZjR2WlAyNnBLMGxqdC04N01fNFRkbUdLUGFIMDF1Ujh5cnpySGFhRlZzdUdSWGdRY1RPN0xHbWc0VFhIOG8tblJlZjBnbmZ0QnoxcnlkVHNUdEw1YzJlb1lrd0RCYXo3SlJpOWlBQzdqNzI?oc=5" target="_blank" rel="noopener">새라소타 학생들, 학교 내 AI 위험성 경고… 교육구 새 정책 채택</a> <span style="color:#718096;font-size:.86em;">· WUSF · 11/19</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMihgFBVV95cUxNazU1NDViSG9uLWR2UUxqSV93ZnRTUlBJVXNTUDRlWFRfbUpYS3JTbVVXZnk3Y3JwZHVHRldmSmg5YlhCWVF2bUJUa0RaajJMTXpNMjFXSENsRWtfOC02bk5pUnRYcjhQS0tSQmw4TEJ3WGhJazhwek1ZOVp1TmIwYklqbTFSQQ?oc=5" target="_blank" rel="noopener">미국 앤아런델 교육구, 교사·학생이 직접 AI 금지 제안</a> <span style="color:#718096;font-size:.86em;">· Capital Gazette · 11/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxNTEkxYW9vZjl2c2RXcjZfM1NFT0VpRDNmaUF4OEEyRmZJOXhvSzdHdEptdWVWZTU1VTJjN05pVHhiQll5U1EzZnlfNGJRVzRiVlZJdWZnV2FNcDRsSVhkWWtNd1RBTWUyVi1zeXhVQjNleUl6UXhXRWVpTzJacVBxZGs0NFIyajFWcXZFOGNCcFRvaGN0dnUxQw?oc=5" target="_blank" rel="noopener">학생이 AI를 쓰는지 여부보다 '어떻게' 쓰는지가 더 중요하다</a> <span style="color:#718096;font-size:.86em;">· District Administration · 11/20</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },
  {
    id:      'wk-2026-46',
    issue:   9,
    period:  '2026-11-09/2026-11-13',
    label:   '2026년 11월 9일 – 13일',
    title:   '제9호 — 고를 권리, 배울 시간',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 구글의 검색 차단 압박에 학교의 선택권을 요구하는 목소리가 커졌고, AI 안경과 과제 대필로 평가가 흔들렸으며, AI를 쓰는 학생은 많아도 제대로 배운 학생은 절반에 못 미친다는 조사가 나왔습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 11월 9일 – 13일 · 티움 위클리 제9호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>이번 주에는 수능을 앞두고, 시험장에 AI 안경을 들고 오면 어떻게 하느냐는 기사가 연일 나왔습니다. 바다 건너에서는 학교가 AI를 끌 수 있느냐를 두고 다툼이 이어졌습니다. 닷새 치 기사를 모아 다시 읽어 보니, 한 가지 물음이 남았습니다. <strong>AI를 고를 권리가 있다면, 그 권리를 쓸 줄 아는 힘은 언제 배우는 걸까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-46.jpg" alt="일러스트 — 학교 도서관 창가 책상에서 선생님이 학생 곁에 앉아 공책의 한 줄을 가리키고, 학생은 연필을 쥐고 있다. 옆의 노트북은 반쯤 덮여 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">노트북을 잠시 덮고, 곁에 앉아 한 줄씩 함께 읽어 가는 시간이 배움이 됩니다.</p>
      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 36건, 해외 34건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">11/9(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">11/10(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">11/11(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">11/12(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">11/13(금)</text>
<rect x="78" y="156" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="171" text-anchor="middle">8</text>
<rect x="359.1" y="156" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="171" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 정리했습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 수능장의 AI 안경과 구글의 교실 AI 통제권 다툼이 겹쳤습니다. &lsquo;AI를 얼마나 윤리적으로 쓰는가&rsquo;가 입시와 학교의 새로운 신뢰 기준으로 떠올랐습니다.</li>
        <li><strong>화</strong> — &lsquo;얼마나 빨리 들이느냐&rsquo;보다 &lsquo;얼마나 안전하고, 고를 수 있게 들이느냐&rsquo;가 더 중요한 질문이 되었습니다.</li>
        <li><strong>수</strong> — AI 사용은 학생부터 중장년까지 이미 보편이 되었지만, 제대로 배우고 안전하게 쓰는 법은 여전히 빈자리로 남았습니다.</li>
        <li><strong>목</strong> — 국회와 지역 도서관에서 AI 리터러시가 정책 화두가 되는 사이, 해외에서는 흔들리는 평가와 학교 안전의 공백이 드러났습니다. &lsquo;속도보다 신뢰&rsquo;라는 말이 남았습니다.</li>
        <li><strong>금</strong> — AI를 얼마나 빨리 교실에 들일지와 어떻게 사람 중심으로 쓸지 사이의 긴장이 국내외에서 함께 커졌습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>끌 수 있어야 고를 수 있습니다</strong> — 지난주에 이어 구글 이야기가 계속되었습니다. 미국의 한 상원의원은 <a href="https://news.google.com/rss/articles/CBMif0FVX3lxTE1BcHVjcWs1NmlQTm16d1JxM0VudWFGa1dhdU85T2NFWDRodGlja25mTmVkZk1wdUFRaG9wRDJWTGJoWWxYUENuUk1aMzBaOWo2WGU1ZTBiZ1NIR3dhV29YSlpSbWxDQzBPcTBUeEZOY2ZYdWZyUXBJOTRHYmhyd3c?oc=5" target="_blank" rel="noopener">구글에 학교가 검색 안의 AI 기능을 끌 수 있게 허용하라고 요구</a>했습니다. 학부모와 교사들은 AI를 막으면 검색도 끊겠다는 압박을 <a href="https://news.google.com/rss/articles/CBMikwFBVV95cUxPUDNXM1JPT3JYbHpSbUJ6Tzc5TXpvallaQmxFVHNDSjJNcFQ0T3hhaXM5TW9sWm0wd1FfQjhZWFBRWnhDdTYzUFBQSUV5d0dCMFgtdGI2cVR5WHNfcmZuajJrSkxEQXIxb2k5V2I2ZVY2c3lRVFRqY2x3QjdienlVOFhZOHlJTm9ZOFZhYkxuQUVZbmc?oc=5" target="_blank" rel="noopener">&ldquo;협박&rdquo;이라고 부르며 반발</a>했고, 보스턴에서는 <a href="https://news.google.com/rss/articles/CBMiekFVX3lxTE1xc25PQ2txRTBNdzhHTzk5djg2ZlJnWmw4anRVTEVkQkI3OHgwaEFLUUdWdWdmNWQwWXBNU0o3amtNTjZYS1RNek5jeGNxRk9DbEdsemRIakhuZXY4Y0paaVhsRFRzSVdMZ0VHXzYwMTY0aTZWSlRoNHVB?oc=5" target="_blank" rel="noopener">시위대가 학교의 선택권을 요구</a>했습니다. 한편 사우스포틀랜드 교육위원회는 <a href="https://news.google.com/rss/articles/CBMikgJBVV95cUxPRGpPTHVkNGp3Yi1NaG5laFU2QmFsU0dJdlhzVWlpd0RHcXlPd0ttRUtWUkF3SWhkUThjRy01azBNS0RFRzRiWWFmRF90SThuaE5felFsakp5RWVDVFhRSWljS2ZRU2lOcWR4SW1NWk5wQkN5T2tzTEJxbzdIRGRWa0hBWGl5WHBSbVRfZVM5WVpsa3l3Ylo3ZzcwQ1hCclRyeWdydTB5Y2R6d2I3RGFMaFNwTERzSTFiUVFnMVdtQ1E0dVRmR2NZMThSbHQ2aHB6YXplamtSTlk0d3J2R3Mtdkt6MF94SDRuc0NSazdTLWNIdEVUYXBYaTUxX0RxcmdVSm44Ym1mLXRPX3EtUEgxcWV3?oc=5" target="_blank" rel="noopener">찬반이 엇갈린 끝에 교실 내 AI 모라토리엄을 부결</a>했습니다. 막는 쪽도, 들이는 쪽도 결국 &lsquo;누가 정하는가&rsquo;를 묻고 있습니다. 안전의 빈틈도 드러났습니다. <a href="https://news.google.com/rss/articles/CBMingFBVV95cUxQYU1DVzZOeHFwTER4TjJyTThrZDBWbnEwUnZPY2ZVOHdCUWI3RWRqLWk5dDJEaU1kYngtZFh5b1J3ZmxiSFpxd19ISFJmWWNkbDVZMk5ucFdWeXVmNE5xdUNmMzBfRW1DMnk2b0ZxNU1Vem9ERzQzdVR6eTVfZVNOd29YbUFVODNwaUNjdXlIVlk5UUFsanRxYWZnNzhjZw?oc=5" target="_blank" rel="noopener">13세 학생이 학교 노트북으로 AI에 자살 관련 질문을 했지만 수주간 아무도 알아차리지 못했다</a>는 보도입니다. 고를 권리는 지킬 책임과 함께 갑니다.<br/><br/></li>
        <li><strong>평가가 흔들리고 있습니다</strong> — 수능을 앞두고 AI 안경이 큰 화제였습니다. 교육부 전수조사에서 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTFBHWHdaZE5yaHptN1c4RXZNa1UxYWJCRWFWdnN4S1VDTURLSC1EdW5zMnRkVERybXFfZG1YU0lZMUZJLW14ZnU2dmFPem1vSzFQczJwdHJfS3BvSXVUMzNjTS1pSlhwSzdDaHRscktscjY?oc=5" target="_blank" rel="noopener">AI 스마트안경을 이용한 내신평가 부정행위 4건이 적발</a>되었고, <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE9HcGxxNG5rdzMwbjV1RXkxOVNYcWIyNUU2eUg0djRjdEdFXzNjMmp2Q3RWckkxdjI0WXFYRFRoc2s0QVp1SjhoUmVRUXpwNTBoSkZYQktnWTlON3Zta1NERFd6Z0Q5Zy1zbEE?oc=5" target="_blank" rel="noopener">AI 안경으로 변호사시험 문제를 풀었더니 정답률이 26%였다</a>는 보도도 나왔습니다. 교실 안의 고민도 깊습니다. <a href="https://news.google.com/rss/articles/CBMibkFVX3lxTE1ocVA3OWRkbnVuN1pGbl95VWtGdUd2bVhhY0F6OWxRdWpLR2VMNmZ4Z0cyeFhWUTVDZ253V2V6MzUtb3ZORGZUX3FDQzNiZjZhcVUzTHBUSkFBaGI0SW04OXRqSWZEZmRuYjZodXpR0gFzQVVfeXFMTmpZYlhGZDUwSlRpTFdWeHRkU1lmeUFiclJXX0dhNDlacGlWMGJvdGVlMVVvVm9hNnE3ZEhSSUItME1vUUlGY3dMWXMyQ3JYcXFpV2JRdGM0ekJxNUZnNU91M0JpVVh2bTJabDRRMGFDUlZZMA?oc=5" target="_blank" rel="noopener">학생 100명 중 20명의 답이 똑같아 채점을 어떻게 해야 하느냐</a>는 기사였습니다. 영국 고등교육 규제기관은 <a href="https://news.google.com/rss/articles/CBMisAFBVV95cUxQcnRuQjZGUU9xbUxieGFPbU9Yal9meFoxVlhVUkVCcm1DRVdrcE5LZzZEQlZJWFk2Y3k1LXNYTmZKOWd3dHh0TjFER0hScGJNUmlwWm9KaU9mOGZRMnV5TU5YeS1pd210Vmk1cUJ0VlJtV3k1aFNid3hvcl9yRlBpRWlVTDlVVVlYS295SUstY3B3Q19YOF8tTU81UkZmaWhZWF9QbkhjRWdKVlpQSXE1Qg?oc=5" target="_blank" rel="noopener">AI 때문에 대학 과제 평가가 &lsquo;거의 불가능&rsquo;해졌다</a>고 밝혔습니다. 한 미국 교사는 <a href="https://news.google.com/rss/articles/CBMivwFBVV95cUxQd1AwOTZlN29pUThJdEI2cVBvRHV5d1BsTGk5VlRxTGNQZUJjNDZYVml6UmRjYnN6X2hxT00wM2JOWmV4M0oyR3l6bnJBa0dnbzZVdXVwcnVZeXNsdFdfbHg5d1NKQTdRVzMwN1psbURpM0RTUlRQTm1Ca0Q2dVR3RU9PMjk0OEFDNHFfTlV3Y0l4OUxhWUJBMC1seGdSYW4zNWhiSy0tTWRrVXhwZEtHQ2d5M0lCT1JXX0RtcjNnMA?oc=5" target="_blank" rel="noopener">집에서 쓰는 에세이 과제를 접고, 배우는 과정을 수업 안에서 다시 설계한 경험</a>을 나눴습니다. 결과물만으로는 배움을 확인하기 어려워졌습니다.<br/><br/></li>
        <li><strong>쓰는 사람은 많은데, 배운 사람은 적습니다</strong> — 오픈AI 보고서에 따르면 <a href="https://news.google.com/rss/articles/CBMidkFVX3lxTE9qM3lvWkhmRUxramwtSjVBR19qSlZhWm5uWmlyS19STkJuWThrczVhT2VkSy1mbjgzNHcxTzJHaEZUMk1kMWQwNXdFLXp2cFlLb0xkR0daSWlPT0hjMnUwUkpOSkltQ1lISG9vZDlmWHc3SUFWemc?oc=5" target="_blank" rel="noopener">학생의 79%가 숙제에 AI를 쓰지만, 사용법을 제대로 배운 학생은 47%</a>에 그쳤습니다. 오픈AI는 학생의 AI 사용이 학교의 가이드라인보다 앞서 간다며 <a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxNSzNkU0IwWEJwaVhaRHVYR3RZTFQ1YVdqZkwxNnIxMjMtOGpGeVJGWUMwaDU1QWhreHB0R3U0eHJCQnhLZWdyNjNMWm96NTNvbTYwbDFfSS1XN2p6SjFzMWJGQ2VNTHN5UXVpR1gweTd1LTlqLUpZaUNQay1ITkR5SDBveUVBLVRGX21BTUJEV1A0TWxFaGlvT3NwZVFGclhTYnlWWlJCNHJVU0UxbmtFWE12NF9tdVZYME9r?oc=5" target="_blank" rel="noopener">교사 연수를 늘리자고 촉구</a>했습니다. 하버드 연구진은 <a href="https://news.google.com/rss/articles/CBMirgFBVV95cUxNQU1sZGJSbENuYVI3UllwUV96YnB2SWtRR1JNUF9Ia3JENWlzQ21OdTRHZ3lCWk9BU1Zpc3I1RWlURnpyQmNvSXVkT1EzekxoYVZkZzM1WnJ3dmY5TVNnZE9yNXVXT1BBd2hjZzRMMHJndU5kS19maE9keVNWR1RTRktjTlR5OURGVVVfakhxeUtoZTY4MU9zVFNSMTBFUEMxbUk2SHV2cVFtclFYVXc?oc=5" target="_blank" rel="noopener">5000여 건의 연구를 모아 AI가 학습을 돕는 경우와 방해하는 경우를 나누어</a> 보았습니다. 국내에서는 국회 심포지엄에서 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE5raXJMbHZzbVBUa0FRd1BEVjlZQ0NsNV83bTFHaHFCZTY1NHdFV0N6Z0VjbVFUWUhfeE9TeGZFTVE0cEFTVGpMeWxSY3F2dk84T3VDOTBnblJ4YmUzVVVjZzIydjlRZmRXLUxV?oc=5" target="_blank" rel="noopener">AI 시대 교육의 핵심은 &lsquo;사람의 판단&rsquo;</a>이라는 말이 나왔습니다. 도구는 이미 손에 있습니다. 비어 있는 것은 배우는 시간입니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">19</text>
<text class="lb" x="140" y="59" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="45" width="271.6" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="429.6" y="59">12</text>
<text class="lb" x="140" y="89" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="75" width="203.7" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="361.7" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="105" width="158.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="316.4" y="119">7</text>
<text class="lb" x="140" y="149" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="135" width="135.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="293.8" y="149">6</text>
<text class="lb" x="140" y="179" text-anchor="end">안전·개인정보</text>
<rect x="150" y="165" width="135.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="293.8" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="195" width="135.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="293.8" y="209">6</text>
<text class="lb" x="140" y="239" text-anchor="end">격차·형평</text>
<rect x="150" y="225" width="113.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="271.2" y="239">5</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>정책·가이드라인</strong>으로 19건이었습니다. 세 주 연속 첫째입니다. 둘째는 9건에서 12건으로 늘어난 <strong>현장·체험·진로</strong>입니다. 눈에 띄는 변화는 <strong>안전·개인정보</strong>입니다. 3건에서 6건으로 두 배가 되었습니다. <strong>리터러시 제도화</strong>도 8건에서 9건으로 조금 늘었습니다. 반대로 <strong>기업·직장 AI교육</strong>은 9건에서 6건으로, <strong>교사·리더의 역할</strong>은 8건에서 6건으로 줄었습니다. 사고력·정서·의존 경고는 8건에서 7건, 격차·형평은 지난주와 같은 5건이었습니다. 이번 주에는 규칙 이야기와 함께 안전 이야기가 다시 늘었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>AI를 고를 권리도, 믿을 수 있는 평가도, 결국 제대로 배운 사람이 있어야 지켜집니다.</strong></p>
      <p>고른다는 것은 아는 데서 시작합니다. AI가 무엇을 할 수 있고 무엇을 못 하는지 모르면, 끄는 것도 켜는 것도 고른 것이 아닙니다. 누군가 정해 준 대로 따르는 것입니다. 그래서 &ldquo;쓸까, 말까?&rdquo;보다 먼저 물을 것이 있습니다. &ldquo;나는 이것을 배운 적이 있는가?&rdquo;입니다. 또한, &ldquo;나는 이것에 대하여 어떤 기준을 가지고 있는가?&rdquo;입니다.</p>
      <p>예를 들어 두 학생이 같은 과제를 AI의 도움을 받아 냈다고 해 봅시다. 한 학생은 왜 그런 답이 나왔는지 설명하지 못합니다. 다른 학생은 어디까지 AI에게 맡겼고 어디부터가 자기 생각인지 말할 수 있습니다. 낸 글은 비슷해도 배움은 다릅니다. 평가가 흔들리는 까닭은 글이 비슷해져서가 아니라, 그 차이를 글만으로는 볼 수 없게 되었기 때문입니다. 또한 AI가 준 답을 선택한다고 할 때, 선택의 기준이 없으면 전체 답변은 일관성도 사라집니다.</p>
      <p>배움은 혼자서는 잘 자라지 않습니다. 곁에서 &ldquo;여기는 왜 이렇게 썼어요?&rdquo; 하고 물어 주는 사람이 필요합니다. 티움이 협력하는 <a href="https://talentium.co.kr/aiacademy/" target="_blank" rel="noopener">목회자를 위한 AI 아카데미</a> 1기도 11월 3일과 10일, 두 번의 시간을 마치고 셋째 주를 앞두고 있습니다. 저도 강사로 함께하고 있습니다. 매 시간 붙드는 원칙은 같습니다. AI가 만든 결과는 사람이 검토하고 책임진다는 것입니다. 쓰는 법을 서둘러 익히기보다 배우는 시간을 함께 내는 일, 저는 그것이 곁에 앉는 일의 한 모습이라고 생각합니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. 최근에 AI의 도움을 받아 만든 글이나 답을 하나 골라, 어디까지가 AI의 몫이고 어디부터가 내 생각인지 한 줄로 적어 보십시오. 그 경계가 보이면, 고를 수 있습니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMif0FVX3lxTE1BcHVjcWs1NmlQTm16d1JxM0VudWFGa1dhdU85T2NFWDRodGlja25mTmVkZk1wdUFRaG9wRDJWTGJoWWxYUENuUk1aMzBaOWo2WGU1ZTBiZ1NIR3dhV29YSlpSbWxDQzBPcTBUeEZOY2ZYdWZyUXBJOTRHYmhyd3c?oc=5" target="_blank" rel="noopener">상원의원, 구글에 학교가 검색 내 AI 기능을 끌 수 있도록 허용하라 요구</a> <span style="color:#718096;font-size:.86em;">· The New York Times · 11/10</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMikwFBVV95cUxPUDNXM1JPT3JYbHpSbUJ6Tzc5TXpvallaQmxFVHNDSjJNcFQ0T3hhaXM5TW9sWm0wd1FfQjhZWFBRWnhDdTYzUFBQSUV5d0dCMFgtdGI2cVR5WHNfcmZuajJrSkxEQXIxb2k5V2I2ZVY2c3lRVFRqY2x3QjdienlVOFhZOHlJTm9ZOFZhYkxuQUVZbmc?oc=5" target="_blank" rel="noopener">학부모·교사들, 구글의 "검색 기능 중단" 압박에 반발 "이건 협박"</a> <span style="color:#718096;font-size:.86em;">· The Guardian · 11/10</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiekFVX3lxTE1xc25PQ2txRTBNdzhHTzk5djg2ZlJnWmw4anRVTEVkQkI3OHgwaEFLUUdWdWdmNWQwWXBNU0o3amtNTjZYS1RNek5jeGNxRk9DbEdsemRIakhuZXY4Y0paaVhsRFRzSVdMZ0VHXzYwMTY0aTZWSlRoNHVB?oc=5" target="_blank" rel="noopener">구글 AI 거부 학교 검색 차단에 시위대 반발, 선택권 요구</a> <span style="color:#718096;font-size:.86em;">· The Boston Globe · 11/12</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMikgJBVV95cUxPRGpPTHVkNGp3Yi1NaG5laFU2QmFsU0dJdlhzVWlpd0RHcXlPd0ttRUtWUkF3SWhkUThjRy01azBNS0RFRzRiWWFmRF90SThuaE5felFsakp5RWVDVFhRSWljS2ZRU2lOcWR4SW1NWk5wQkN5T2tzTEJxbzdIRGRWa0hBWGl5WHBSbVRfZVM5WVpsa3l3Ylo3ZzcwQ1hCclRyeWdydTB5Y2R6d2I3RGFMaFNwTERzSTFiUVFnMVdtQ1E0dVRmR2NZMThSbHQ2aHB6YXplamtSTlk0d3J2R3Mtdkt6MF94SDRuc0NSazdTLWNIdEVUYXBYaTUxX0RxcmdVSm44Ym1mLXRPX3EtUEgxcWV3?oc=5" target="_blank" rel="noopener">사우스포틀랜드 교육위원회, 찬반 엇갈렸지만 교실 내 AI 모라토리엄 부결</a> <span style="color:#718096;font-size:.86em;">· newscentermaine.com · 11/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMingFBVV95cUxQYU1DVzZOeHFwTER4TjJyTThrZDBWbnEwUnZPY2ZVOHdCUWI3RWRqLWk5dDJEaU1kYngtZFh5b1J3ZmxiSFpxd19ISFJmWWNkbDVZMk5ucFdWeXVmNE5xdUNmMzBfRW1DMnk2b0ZxNU1Vem9ERzQzdVR6eTVfZVNOd29YbUFVODNwaUNjdXlIVlk5UUFsanRxYWZnNzhjZw?oc=5" target="_blank" rel="noopener">13세 학생, 학교 노트북으로 AI에 자살 관련 질문…수주간 미탐지</a> <span style="color:#718096;font-size:.86em;">· WIRED · 11/12</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMicEFVX3lxTFBHWHdaZE5yaHptN1c4RXZNa1UxYWJCRWFWdnN4S1VDTURLSC1EdW5zMnRkVERybXFfZG1YU0lZMUZJLW14ZnU2dmFPem1vSzFQczJwdHJfS3BvSXVUMzNjTS1pSlhwSzdDaHRscktscjY?oc=5" target="_blank" rel="noopener">교육부, 전국 중·고교 전수조사 'AI 스마트안경 활용 내신평가 부정행위 4건 적발'</a> <span style="color:#718096;font-size:.86em;">· 한국강사신문 · 11/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE9HcGxxNG5rdzMwbjV1RXkxOVNYcWIyNUU2eUg0djRjdEdFXzNjMmp2Q3RWckkxdjI0WXFYRFRoc2s0QVp1SjhoUmVRUXpwNTBoSkZYQktnWTlON3Zta1NERFd6Z0Q5Zy1zbEE?oc=5" target="_blank" rel="noopener">AI 안경, 변호사시험 정답률 26%…수능 부정행위는 이미 현실</a> <span style="color:#718096;font-size:.86em;">· OBC 뉴스 · 11/12</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibkFVX3lxTE1ocVA3OWRkbnVuN1pGbl95VWtGdUd2bVhhY0F6OWxRdWpLR2VMNmZ4Z0cyeFhWUTVDZ253V2V6MzUtb3ZORGZUX3FDQzNiZjZhcVUzTHBUSkFBaGI0SW04OXRqSWZEZmRuYjZodXpR0gFzQVVfeXFMTmpZYlhGZDUwSlRpTFdWeHRkU1lmeUFiclJXX0dhNDlacGlWMGJvdGVlMVVvVm9hNnE3ZEhSSUItME1vUUlGY3dMWXMyQ3JYcXFpV2JRdGM0ekJxNUZnNU91M0JpVVh2bTJabDRRMGFDUlZZMA?oc=5" target="_blank" rel="noopener">100명 중 20명 답 똑같은데 채점은 어떻게? 'AI 딜레마' 빠진 교실</a> <span style="color:#718096;font-size:.86em;">· 한국일보 · 11/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMisAFBVV95cUxQcnRuQjZGUU9xbUxieGFPbU9Yal9meFoxVlhVUkVCcm1DRVdrcE5LZzZEQlZJWFk2Y3k1LXNYTmZKOWd3dHh0TjFER0hScGJNUmlwWm9KaU9mOGZRMnV5TU5YeS1pd210Vmk1cUJ0VlJtV3k1aFNid3hvcl9yRlBpRWlVTDlVVVlYS295SUstY3B3Q19YOF8tTU81UkZmaWhZWF9QbkhjRWdKVlpQSXE1Qg?oc=5" target="_blank" rel="noopener">AI로 대학 과제 평가가 '거의 불가능'해졌다 – 영국 규제기관</a> <span style="color:#718096;font-size:.86em;">· The Guardian · 11/12</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMivwFBVV95cUxQd1AwOTZlN29pUThJdEI2cVBvRHV5d1BsTGk5VlRxTGNQZUJjNDZYVml6UmRjYnN6X2hxT00wM2JOWmV4M0oyR3l6bnJBa0dnbzZVdXVwcnVZeXNsdFdfbHg5d1NKQTdRVzMwN1psbURpM0RTUlRQTm1Ca0Q2dVR3RU9PMjk0OEFDNHFfTlV3Y0l4OUxhWUJBMC1seGdSYW4zNWhiSy0tTWRrVXhwZEtHQ2d5M0lCT1JXX0RtcjNnMA?oc=5" target="_blank" rel="noopener">집에서 쓰는 에세이 과제가 죽은 날: AI 채점 대신 진짜 학습 설계로</a> <span style="color:#718096;font-size:.86em;">· EdSurge · 11/12</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMidkFVX3lxTE9qM3lvWkhmRUxramwtSjVBR19qSlZhWm5uWmlyS19STkJuWThrczVhT2VkSy1mbjgzNHcxTzJHaEZUMk1kMWQwNXdFLXp2cFlLb0xkR0daSWlPT0hjMnUwUkpOSkltQ1lISG9vZDlmWHc3SUFWemc?oc=5" target="_blank" rel="noopener">OpenAI 보고서, 학생 79%가 숙제에 AI 사용하지만 제대로 배운 비율은 47%</a> <span style="color:#718096;font-size:.86em;">· BigGo Finance · 11/11</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxNSzNkU0IwWEJwaVhaRHVYR3RZTFQ1YVdqZkwxNnIxMjMtOGpGeVJGWUMwaDU1QWhreHB0R3U0eHJCQnhLZWdyNjNMWm96NTNvbTYwbDFfSS1XN2p6SjFzMWJGQ2VNTHN5UXVpR1gweTd1LTlqLUpZaUNQay1ITkR5SDBveUVBLVRGX21BTUJEV1A0TWxFaGlvT3NwZVFGclhTYnlWWlJCNHJVU0UxbmtFWE12NF9tdVZYME9r?oc=5" target="_blank" rel="noopener">OpenAI, 학생 AI 숙제 활용 확산 속 교사 연수 확대 촉구</a> <span style="color:#718096;font-size:.86em;">· EdTech Innovation Hub · 11/13</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMirgFBVV95cUxNQU1sZGJSbENuYVI3UllwUV96YnB2SWtRR1JNUF9Ia3JENWlzQ21OdTRHZ3lCWk9BU1Zpc3I1RWlURnpyQmNvSXVkT1EzekxoYVZkZzM1WnJ3dmY5TVNnZE9yNXVXT1BBd2hjZzRMMHJndU5kS19maE9keVNWR1RTRktjTlR5OURGVVVfakhxeUtoZTY4MU9zVFNSMTBFUEMxbUk2SHV2cVFtclFYVXc?oc=5" target="_blank" rel="noopener">하버드, 5000여 건 연구로 "AI가 학습을 돕는가 방해하는가" 분석</a> <span style="color:#718096;font-size:.86em;">· Education Week · 11/13</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE5raXJMbHZzbVBUa0FRd1BEVjlZQ0NsNV83bTFHaHFCZTY1NHdFV0N6Z0VjbVFUWUhfeE9TeGZFTVE0cEFTVGpMeWxSY3F2dk84T3VDOTBnblJ4YmUzVVVjZzIydjlRZmRXLUxV?oc=5" target="_blank" rel="noopener">디지털리터러시협회, 국회서 AI 교육정책 심포지엄…"사람의 판단이 핵심"</a> <span style="color:#718096;font-size:.86em;">· 내외경제TV · 11/13</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },
  {
    id:      'wk-2026-45',
    issue:   8,
    period:  '2026-11-02/2026-11-06',
    label:   '2026년 11월 2일 – 6일',
    title:   '제8호 — 선택이 조건이 될 때',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 구글이 AI를 거부하는 학교에 검색 기능을 끊겠다고 해 논란이 된 가운데, 도구보다 판단하는 힘을 키우자는 목소리와 가르칠 사람을 먼저 세우자는 움직임이 이어졌습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 11월 2일 – 6일 · 티움 위클리 제8호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>혹시 이번 주에 이런 질문을 떠올려 보신 적이 있으신가요? &ldquo;AI를 쓰지 않아도 괜찮을까?&rdquo; &ldquo;쓰라고는 하는데, 어떻게 써야 하지?&rdquo; 이번 주 뉴스는 이 두 질문 사이에 있었습니다. 닷새 치 기사를 모아 다시 읽어 보니, 결국 한 가지 물음으로 모였습니다. <strong>AI가 선택이 아니라 조건이 될 때, 우리는 무엇을 먼저 갖춰야 할까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-45.jpg" alt="일러스트 — 교실에서 선생님이 한 장의 글을 가리키고, 학생이 연필을 쥐고 곁에서 함께 읽는 모습. 책상 끝에는 덮어 둔 태블릿이 놓여 있다" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">AI는 조건이 되어 가도, 판단은 곁에 앉아 함께 길러 갑니다.</p>
      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 36건, 해외 34건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">11/2(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">11/3(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">11/4(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">11/5(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">11/6(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 'AI를 얼마나 가르칠까'에서 'AI를 어떻게 책임 있게 가르칠까'로, 시니어·청소년·교사·기관 담당자 모두가 같은 질문 앞에 섰습니다.</li>
        <li><strong>화</strong> — 교육청 예산이 AI 교육으로 모이는 가운데 수능장의 AI 안경과 학부모의 불안이 겹쳤고, 해외 대학은 고령층을 위한 AI 프로그램을 내놓았습니다. 질문은 &ldquo;쓰게 할 것인가, 분별하게 할 것인가&rdquo;였습니다.</li>
        <li><strong>수</strong> — 국내는 교육부와 교육청이 가짜뉴스 판별력과 질문하는 힘을 축으로 AI 리터러시를 제도화하고, 해외는 구글이 AI를 거부하는 학교에 검색 기능을 끊겠다고 해 역풍을 맞았습니다.</li>
        <li><strong>목</strong> — '쓸지 말지'를 넘어 '누가 기준을 정하고 누가 가르치는가'로 논점이 옮겨 갔습니다. 빅테크·대학·교육청이 저마다 가이드라인과 성인 교육 프로그램을 내놓았습니다.</li>
        <li><strong>금</strong> — 쟁점이 '도구 보급'에서 '판단력·거버넌스·안전성'으로 옮겨 가고 있습니다. 구글 정책 논란과 국내의 '판단하는 리더십' 논의가 같은 곳을 가리켰습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>선택이 조건으로 바뀌었습니다</strong> — 이번 주 해외 뉴스의 중심은 구글이었습니다. 구글이 <a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxPa2ZWRmYyZW9YZng5SmhjYnpjQ213dnRKVjVjNW1rcS1RRFoxVUFKYnl2VlVjMk1abE1kQTE2Qk1Ea09WcHlvMjFNbTREWnhmYXZiTjE5RTY0bUdMZGsyRFRCNDNWQjg0SG90WXlaSVV1d19iV0x4UEVnVlFzS3dyVWZB?oc=5" target="_blank" rel="noopener">AI 도구를 거부하는 학교에는 검색 기능을 제공하지 않겠다</a>고 발표했다는 보도가 나왔고, <a href="https://news.google.com/rss/articles/CBMipgFBVV95cUxOXy03X2dmb3lQZTZnQjR6NjhERkxCb2lVNWNaTUZ0cUowb1J2NWNiSlRPWHAtb09OZ2UzR1hSME5Jc0YwUWc2OHdmYUQweTJlRDkxOUZXenNBNTBaZUVmVFhhTjJRLXRXVk9BcXpkb1NIX1pTVGtZUTU1cG94T1dVVTNiX1kxRmQydHNfY2pxSlJCQmd6aFNBU3NzN3JwekhabEhHdUJn?oc=5" target="_blank" rel="noopener">이런 정책이 오히려 학생과 학교를 경쟁 플랫폼으로 이동시킬 수 있다</a>는 분석도 이어졌습니다. 같은 주에는 <a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxPRDJSNmxEaUpEVjlUZ3dsbnBSNGdUd1VIc0VPajhDTFlFTFlsMkVxZzdFVXdTU0x0WEEtVnpsUWxFam5veVdYbld1MGRHWkp4MWxhXzMwbEFTS2E4UDBnNGFvZUZ2dkhIMXdzWHZ3bDNXbURaSXNSMEh4TGZxcUZqWWt0RXlxWENCbUg3S2twam5SdjEtWXVMT3lwYjFtSjZrTDI2UDNoVXV1V3VPcjg0azAtZFFaXzZFVnhVbG9B?oc=5" target="_blank" rel="noopener">구글 AI가 학교에서 한 청소년의 정신건강 위기를 유발했다는 소송</a>도 제기되었습니다. 소송은 한쪽의 주장이므로 결과를 지켜봐야 합니다. 일터에서도 비슷한 이야기가 나왔습니다. <a href="https://news.google.com/rss/articles/CBMimwFBVV95cUxOc01IeDljYkxEaWZBUHVSTmVQMnJJbmF1OUtJbnhUVUZ0TGI2TEYzZ0lYbTRKTjZYVWg3cGtHVlFHcmo1a1N5UDhHcmk0TmtMNHpvWnNtbk5xd2YxQ1FRU0FYMUNSWGJRUzJvdFJhWmpDelJnNGtQY2JFREdFVmYtYW41U0w4dzJCQnlMc3NaMVo4ay03YnNuY2lkMA?oc=5" target="_blank" rel="noopener">직장에서 AI 사용을 의무화하면 오히려 역효과를 낼 수 있다</a>는 분석입니다. 쓰라고 미는 힘이 세질수록, 쓰지 않을 자유는 줄어듭니다.<br/><br/></li>
        <li><strong>도구보다 판단이 먼저라는 목소리가 커졌습니다</strong> — 국내 일터에서는 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE5BQXhCMGcwWFQzOTBxMUcxX214dUszWE5WdDBkWHRweVU1MFRWd2hISFZWVnpJNTBmbWVpRDZnWDFiTDluNFdfMDB4V2tGSGc4YUs5OWVtTlhKQQ?oc=5" target="_blank" rel="noopener">AI로 일은 빨라졌는데 성과는 그대로라는 지적과 함께 &lsquo;판단하는 리더십&rsquo;이 거론</a>되었고, 전선업계에서는 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5wUF9wX0hid2c4bnhyYUt1TF9VdDRPc0RaTFJzeV9FOTBHeVRGNHl5cWpQT3NyS3VQTUJNUUxvbEgxYktNREg2RWE1VWpZREVFZDUxOXg2WTdjbXdaNVM5eTB5QWZHMHZPbVVYa9IBcEFVX3lxTFByMjQ4UnBrcHVqRGVtRUFhMHdXQWY5LWdXTDUyblJtRUhtNE9mVFQxNkxCbWhvaklraFA1MHpSQkFJMHJFOW1BVXF5cFhXODFzVHNOOEFjbnFDNmZxYUNkbXVKMkg5dEN1Q1V1SEhrSEE?oc=5" target="_blank" rel="noopener">조직이 바뀌지 않은 채 AI만 들이는 것을 &lsquo;마차에 내비 단 격&rsquo;</a>이라고 했습니다. 교육 쪽도 같은 곳을 가리켰습니다. 교육부 장관은 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE40YXRGekg5UTJTNllMeTU4RmZiYmZzaEhMTHFiT1N0c2FqTGQ4MXZGTGNBejEtSUUyYk1EakxyaWYzMk5WMUhHTkEyaE1KUWptWVUtbGNBcmNlUQ?oc=5" target="_blank" rel="noopener">&lsquo;질문하는 힘&rsquo;을 강조</a>했고, 교육부는 <a href="https://news.google.com/rss/articles/CBMiWEFVX3lxTE5hQ2F6NThlaWtWdkFaVlBmLXdWU1pRUnJwNEh1U29tSFJMWUdLRzc2RXhuNTlXYXNxcmFGU1FrRWlkR2JnNmZqNlpOVmpScFl2bFEyMHg4LXLSAVhBVV95cUxOYUNhejU4ZWlrVnZBWlZQZi13VlNaUVJycDRIdVNvbUhSTFlHS0c3NkV4bjU5V2FzcXJhRlNRa0VpZEdiZzZmajZaTlZqUnBZdmxRMjB4OC1y?oc=5" target="_blank" rel="noopener">초·중·고생 절반 이상이 가짜뉴스를 접했다며 내년부터 5000학급에 미디어 문해교육을 넓히겠다</a>고 밝혔습니다. <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1DUVdlNzllelBnRlZDTHFDdDUwNVY4U09xaWJzRFBNNjdtWE1oVDJvbGEzYkNYUTFPeWJCTkM1UkRTNmlLS29HR0x2Sm1Rd2tHWTE1dzVyX012UQ?oc=5" target="_blank" rel="noopener">AI가 좋은 결과물을 내 주어도 사용자의 전문성까지 키워 주지는 않는다</a>는 지적도 있었습니다. 도구를 쓰는 법과 판단하는 힘은 다른 일입니다.<br/><br/></li>
        <li><strong>가르칠 사람이 먼저 서야 한다는 신호가 나왔습니다</strong> — 미국 주정부들의 에듀테크 우선순위 조사에서 <a href="https://news.google.com/rss/articles/CBMi4AFBVV95cUxPMFBPWFFWZ3dzXzJic1h3MXhoSUFIaDlGTVVtUzF6S0lzRGI3ekJiMVFSb1Z5SWlxMXlQajBRdWw2UmxXa3pmN2VoVkpCcF9zSzJqX0MzSEJ4Q2ZiLW1hektteEZzVUY1dDFwZWkwbmM5VjJMUUpvd3QweU1QZUZJOFNjbF9fUTZ4cWloUmlVUmZrOGpUQnJTaWpseGVoWk5VRWU1ZGhGaWVWaERmRWQ3dDBlNDVqT19LVVBQZ3RXNmxoUjA0X1BvTnI1ZEhjYjR5ZzRkOUpqbFEyR1lMbnFTZQ?oc=5" target="_blank" rel="noopener">AI가 1위였지만, 교사 연수는 가장 빠르게 커지는 미충족 수요</a>로 나타났습니다. 도구를 들이는 속도에 가르치는 사람을 세우는 속도가 못 미친다는 뜻으로 읽힙니다. 이에 맞춘 움직임도 보였습니다. Scale AI는 <a href="https://news.google.com/rss/articles/CBMiaEFVX3lxTFAxWmFrX0EtLUxxTTRxSW9wMGI1ZkRRSUNVUEU2VG1hX0pYNHVQUmw1X2FQbHpNZEhGbXVTYU9UUUdqLTh2UzJpaEdfMlhtMndxQXRyd2FNakp2V2VPMEV1WDFMRHFRZnFR?oc=5" target="_blank" rel="noopener">교사를 위한 전국 단위 AI 마이크로자격증</a>을 내놓았고, 케임브리지 보고서는 <a href="https://news.google.com/rss/articles/CBMi-AFBVV95cUxNWF9HMWVXSFFxb3haM3lfVEpRLWcwRlNtVUVlN2Q3QUV6Ym03dzVwOW9wSjNNelNsbzJJdGMwZkxGMHdnQzVVRVpPdU5TSV9EWFQzNWJhLVhncUlTS1NfaXhHZkZ1WlUtSmFadjk4bG05NExaeWJlT1hnOWx5WkdpcGZraUhOM1hiZ3VUT19PMW82ajVrZEt3WmQxYkRZaUViM2JmY3BXYVNyQUZUaDR5MGh1TVgzcVItMUVzYTlHRDZFSUdmOFpodzE5S2pkMkVYR0xka0UtZXFhc2FrRG05ZUIweTRnY2w4R3dWOHdrcHQ5YmM5dUhIMA?oc=5" target="_blank" rel="noopener">학교 AI 정책에 교사의 목소리를 더 강하게 반영하라</a>고 권고했습니다. 국내에서는 서울대 AI융합교육학과와 에듀테크 스타트업들이 <a href="https://news.google.com/rss/articles/CBMiZkFVX3lxTFBDbDA5ZkZKS3dhTmhVQVdIS0lQblh3MEZsWXFsd1hzUE1jTU5yXy1tY2t5TkZkQ01QckhKQ0hyLVZYWk9sQmNjRzFwaUVYcjA3aDYydTZxSWZPNXZIS2FvcXlsNWM4dw?oc=5" target="_blank" rel="noopener">현직 교사가 직접 참여하는 현장 연구를 넓히기로 협약</a>을 맺었습니다. 배우는 사람의 범위도 넓어졌습니다. 오픈AI는 미국 5개 도시에서 <a href="https://news.google.com/rss/articles/CBMisgFBVV95cUxPcDV6Q0hZR2stN2ZhODY1NzdTMFp4S1ZkYVBtR0RCNExISksxZ2ZnSjVpT0Q5UlV4S2ppM2NSWlU0MHU1dnhYQVJEaXBVdXJvQngwb3VVVnktNUY2RTNKZVRtSVJvMFVNNzZSVXVyUER3bmg5TFJxQkNBTE13RFp6S2lBbnZxdy05SzVQVTR6V2s4LWlvazFVYzVCUFJ5ZUFnYmJaZEhZZERRTjBraU80bXZR?oc=5" target="_blank" rel="noopener">돌봄제공자를 위한 무료 챗GPT 교육</a>을 운영합니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">20</text>
<text class="lb" x="140" y="59" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="45" width="193.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="351.5" y="59">9</text>
<text class="lb" x="140" y="89" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="75" width="193.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="351.5" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="105" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="119">8</text>
<text class="lb" x="140" y="149" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="135" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="165" width="172.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="330.0" y="179">8</text>
<text class="lb" x="140" y="209" text-anchor="end">격차·형평</text>
<rect x="150" y="195" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="209">5</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="64.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="222.5" y="239">3</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>정책·가이드라인</strong>으로 20건이었습니다. 지난주와 같은 수로, 두 주 연속 첫째입니다. 눈에 띄는 변화는 <strong>기업·직장 AI교육</strong>입니다. 5건에서 9건으로 거의 두 배가 되어, 7건에서 9건으로 늘어난 <strong>현장·체험·진로</strong>와 함께 둘째에 올랐습니다. <strong>교사·리더의 역할</strong>도 6건에서 8건으로 늘었습니다. 반대로 <strong>리터러시 제도화</strong>는 11건에서 8건으로, <strong>격차·형평</strong>은 7건에서 5건으로, <strong>안전·개인정보</strong>는 5건에서 3건으로 줄었습니다. 사고력·정서·의존 경고는 9건에서 8건이었습니다. 이번 주에는 규칙 이야기가 여전히 가장 많았지만, 일터와 가르치는 사람의 이야기가 그만큼 따라붙었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>AI가 선택이 아니라 조건이 될수록, 쓰는 법보다 판단하는 힘과 그 힘을 길러 줄 사람이 먼저입니다.</strong></p>
      <p>선택과 조건은 다릅니다. 선택은 내가 고르는 것입니다. 조건은 이미 정해져 있는 것입니다. 선택일 때에는 쓰지 않을 자유가 있습니다. 조건이 되면 그 자유는 줄어듭니다. 그러면 중요한 질문도 달라집니다. &ldquo;쓸까, 말까?&rdquo;가 아니라 &ldquo;쓰되, 어떻게 판단할까?&rdquo;입니다.</p>
      <p>예를 들어 어느 회사가 &ldquo;앞으로 보고서는 AI로 작성합시다&rdquo;라고 정했다고 해 봅시다. 한 직원은 AI가 써 준 글을 그대로 올립니다. 다른 직원은 같은 글을 읽고 틀린 곳을 고치고 빠진 곳을 채웁니다. 두 사람 모두 지시를 따랐습니다. 그러나 결과는 다릅니다. 앞 직원에게는 도구가 있고, 뒤 직원에게는 판단이 있습니다.</p>
      <p>그런데 판단은 혼자서는 잘 자라지 않습니다. 곁에서 &ldquo;정말 그럴까요?&rdquo; 하고 물어 주는 사람이 필요합니다. 이번 주 세 번째 흐름이 마음에 남은 까닭입니다. 티움이 협력하는 <a href="https://talentium.co.kr/aiacademy/" target="_blank" rel="noopener">목회자를 위한 AI 아카데미</a> 1기도 같은 생각으로 짰습니다. 한국인재연구소가 주최하는 4주 과정으로, 지난 11월 3일 첫 시간을 열었고 저도 강사로 함께하고 있습니다. 앞 회차에서는 주보, 회의록, 심방일지 같은 목회 현장의 문서로 직접 해 보며 AI를 쓰는 법을 익힙니다. 마지막 회차로 갈수록 &lsquo;무엇을 AI에게 맡기고 무엇은 맡기지 않을 것인가&rsquo;라는 기준을 세우는 데 시간을 씁니다. 첫 시간의 원칙도 분명했습니다. AI가 만든 문서는 사람이 검토하고 책임진다는 것입니다. 쓰는 법과 분별하는 법을 함께 배우는 일, 저는 그것이 곁에 앉는 일의 한 모습이라고 생각합니다.</p>
      <p>그래서 이번 주에는 한 가지만 해 보시면 좋겠습니다. AI가 써 준 글이나 답을 하나 골라, 처음부터 끝까지 &ldquo;정말 그런가?&rdquo; 하고 물으며 다시 읽어 보십시오. 틀린 곳이나 빠진 곳을 하나 찾으면 충분합니다. 가능하다면 곁에 있는 사람에게도 한 번 읽어 달라고 청해 보십시오.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxPa2ZWRmYyZW9YZng5SmhjYnpjQ213dnRKVjVjNW1rcS1RRFoxVUFKYnl2VlVjMk1abE1kQTE2Qk1Ea09WcHlvMjFNbTREWnhmYXZiTjE5RTY0bUdMZGsyRFRCNDNWQjg0SG90WXlaSVV1d19iV0x4UEVnVlFzS3dyVWZB?oc=5" target="_blank" rel="noopener">구글, AI 거부하는 학교엔 검색 기능 차단키로</a> <span style="color:#718096;font-size:.86em;">· The New York Times · 11/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMipgFBVV95cUxOXy03X2dmb3lQZTZnQjR6NjhERkxCb2lVNWNaTUZ0cUowb1J2NWNiSlRPWHAtb09OZ2UzR1hSME5Jc0YwUWc2OHdmYUQweTJlRDkxOUZXenNBNTBaZUVmVFhhTjJRLXRXVk9BcXpkb1NIX1pTVGtZUTU1cG94T1dVVTNiX1kxRmQydHNfY2pxSlJCQmd6aFNBU3NzN3JwekhabEhHdUJn?oc=5" target="_blank" rel="noopener">구글의 'AI 아니면 끝' 정책, 차세대 사용자를 경쟁사로 내몰 위험</a> <span style="color:#718096;font-size:.86em;">· eMarketer · 11/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxPRDJSNmxEaUpEVjlUZ3dsbnBSNGdUd1VIc0VPajhDTFlFTFlsMkVxZzdFVXdTU0x0WEEtVnpsUWxFam5veVdYbld1MGRHWkp4MWxhXzMwbEFTS2E4UDBnNGFvZUZ2dkhIMXdzWHZ3bDNXbURaSXNSMEh4TGZxcUZqWWt0RXlxWENCbUg3S2twam5SdjEtWXVMT3lwYjFtSjZrTDI2UDNoVXV1V3VPcjg0azAtZFFaXzZFVnhVbG9B?oc=5" target="_blank" rel="noopener">구글 AI, 학교에서 한 청소년의 정신건강 위기 유발했다는 소송 제기</a> <span style="color:#718096;font-size:.86em;">· Bloomberg.com · 11/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimwFBVV95cUxOc01IeDljYkxEaWZBUHVSTmVQMnJJbmF1OUtJbnhUVUZ0TGI2TEYzZ0lYbTRKTjZYVWg3cGtHVlFHcmo1a1N5UDhHcmk0TmtMNHpvWnNtbk5xd2YxQ1FRU0FYMUNSWGJRUzJvdFJhWmpDelJnNGtQY2JFREdFVmYtYW41U0w4dzJCQnlMc3NaMVo4ay03YnNuY2lkMA?oc=5" target="_blank" rel="noopener">직장 내 AI 사용 의무화, 왜 역효과를 낼 수 있나</a> <span style="color:#718096;font-size:.86em;">· The Washington Post · 11/3</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE5BQXhCMGcwWFQzOTBxMUcxX214dUszWE5WdDBkWHRweVU1MFRWd2hISFZWVnpJNTBmbWVpRDZnWDFiTDluNFdfMDB4V2tGSGc4YUs5OWVtTlhKQQ?oc=5" target="_blank" rel="noopener">AI로 일은 빨라졌는데 성과는 그대로?…'판단하는 리더십'이 필요할 때</a> <span style="color:#718096;font-size:.86em;">· 한국경제 · 11/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5wUF9wX0hid2c4bnhyYUt1TF9VdDRPc0RaTFJzeV9FOTBHeVRGNHl5cWpQT3NyS3VQTUJNUUxvbEgxYktNREg2RWE1VWpZREVFZDUxOXg2WTdjbXdaNVM5eTB5QWZHMHZPbVVYa9IBcEFVX3lxTFByMjQ4UnBrcHVqRGVtRUFhMHdXQWY5LWdXTDUyblJtRUhtNE9mVFQxNkxCbWhvaklraFA1MHpSQkFJMHJFOW1BVXF5cFhXODFzVHNOOEFjbnFDNmZxYUNkbXVKMkg5dEN1Q1V1SEhrSEE?oc=5" target="_blank" rel="noopener">조직 변화 없는 AI 도입은 '마차에 내비 단 격'…전선업계, "변화와 리더십 필요"</a> <span style="color:#718096;font-size:.86em;">· 전기신문 · 11/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE40YXRGekg5UTJTNllMeTU4RmZiYmZzaEhMTHFiT1N0c2FqTGQ4MXZGTGNBejEtSUUyYk1EakxyaWYzMk5WMUhHTkEyaE1KUWptWVUtbGNBcmNlUQ?oc=5" target="_blank" rel="noopener">최교진 교육부 장관 "질문하는 힘이 미래 바꾼다"</a> <span style="color:#718096;font-size:.86em;">· 한국경제 · 11/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWEFVX3lxTE5hQ2F6NThlaWtWdkFaVlBmLXdWU1pRUnJwNEh1U29tSFJMWUdLRzc2RXhuNTlXYXNxcmFGU1FrRWlkR2JnNmZqNlpOVmpScFl2bFEyMHg4LXLSAVhBVV95cUxOYUNhejU4ZWlrVnZBWlZQZi13VlNaUVJycDRIdVNvbUhSTFlHS0c3NkV4bjU5V2FzcXJhRlNRa0VpZEdiZzZmajZaTlZqUnBZdmxRMjB4OC1y?oc=5" target="_blank" rel="noopener">초·중·고 절반 이상 가짜뉴스 접했다…교육부, 내년부터 5000학급에 미디어 문해교육 확대</a> <span style="color:#718096;font-size:.86em;">· 아주경제 · 11/4</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE1DUVdlNzllelBnRlZDTHFDdDUwNVY4U09xaWJzRFBNNjdtWE1oVDJvbGEzYkNYUTFPeWJCTkM1UkRTNmlLS29HR0x2Sm1Rd2tHWTE1dzVyX012UQ?oc=5" target="_blank" rel="noopener">"AI가 좋은 결과물 낼 수 있어도, 전문성까지 키워주지 않아"</a> <span style="color:#718096;font-size:.86em;">· 한국경제 · 11/5</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi4AFBVV95cUxPMFBPWFFWZ3dzXzJic1h3MXhoSUFIaDlGTVVtUzF6S0lzRGI3ekJiMVFSb1Z5SWlxMXlQajBRdWw2UmxXa3pmN2VoVkpCcF9zSzJqX0MzSEJ4Q2ZiLW1hektteEZzVUY1dDFwZWkwbmM5VjJMUUpvd3QweU1QZUZJOFNjbF9fUTZ4cWloUmlVUmZrOGpUQnJTaWpseGVoWk5VRWU1ZGhGaWVWaERmRWQ3dDBlNDVqT19LVVBQZ3RXNmxoUjA0X1BvTnI1ZEhjYjR5ZzRkOUpqbFEyR1lMbnFTZQ?oc=5" target="_blank" rel="noopener">미국 주정부 에듀테크 우선순위 1위는 AI, 교사 연수(PD)는 가장 빠르게 커지는 미충족 수요</a> <span style="color:#718096;font-size:.86em;">· Education Week · 11/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiaEFVX3lxTFAxWmFrX0EtLUxxTTRxSW9wMGI1ZkRRSUNVUEU2VG1hX0pYNHVQUmw1X2FQbHpNZEhGbXVTYU9UUUdqLTh2UzJpaEdfMlhtMndxQXRyd2FNakp2V2VPMEV1WDFMRHFRZnFR?oc=5" target="_blank" rel="noopener">Scale AI, 세인트루이스서 전국 단위 교사 AI 마이크로자격증 출범</a> <span style="color:#718096;font-size:.86em;">· Scale AI · 11/2</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi-AFBVV95cUxNWF9HMWVXSFFxb3haM3lfVEpRLWcwRlNtVUVlN2Q3QUV6Ym03dzVwOW9wSjNNelNsbzJJdGMwZkxGMHdnQzVVRVpPdU5TSV9EWFQzNWJhLVhncUlTS1NfaXhHZkZ1WlUtSmFadjk4bG05NExaeWJlT1hnOWx5WkdpcGZraUhOM1hiZ3VUT19PMW82ajVrZEt3WmQxYkRZaUViM2JmY3BXYVNyQUZUaDR5MGh1TVgzcVItMUVzYTlHRDZFSUdmOFpodzE5S2pkMkVYR0xka0UtZXFhc2FrRG05ZUIweTRnY2w4R3dWOHdrcHQ5YmM5dUhIMA?oc=5" target="_blank" rel="noopener">케임브리지 보고서, 정책 입안자는 학교 AI 정책에서 교사 목소리 더 강화해야</a> <span style="color:#718096;font-size:.86em;">· PR Newswire · 11/5</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZkFVX3lxTFBDbDA5ZkZKS3dhTmhVQVdIS0lQblh3MEZsWXFsd1hzUE1jTU5yXy1tY2t5TkZkQ01QckhKQ0hyLVZYWk9sQmNjRzFwaUVYcjA3aDYydTZxSWZPNXZIS2FvcXlsNWM4dw?oc=5" target="_blank" rel="noopener">서울대 AI융합교육학과·앱티마이저·임팩터스, AI 융합교육 현장 연구·활용 확산 MOU 체결</a> <span style="color:#718096;font-size:.86em;">· 벤처타임즈 · 11/5</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMisgFBVV95cUxPcDV6Q0hZR2stN2ZhODY1NzdTMFp4S1ZkYVBtR0RCNExISksxZ2ZnSjVpT0Q5UlV4S2ppM2NSWlU0MHU1dnhYQVJEaXBVdXJvQngwb3VVVnktNUY2RTNKZVRtSVJvMFVNNzZSVXVyUER3bmg5TFJxQkNBTE13RFp6S2lBbnZxdy05SzVQVTR6V2s4LWlvazFVYzVCUFJ5ZUFnYmJaZEhZZERRTjBraU80bXZR?oc=5" target="_blank" rel="noopener">오픈AI, 5개 도시 돌봄제공자 대상 무료 챗GPT 교육 제공</a> <span style="color:#718096;font-size:.86em;">· EdTech Innovation Hub · 11/5</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },
  {
    id:      'wk-2026-44',
    issue:   7,
    period:  '2026-10-26/2026-10-30',
    label:   '2026년 10월 26일 – 30일',
    title:   '제7호 — 안경을 막는 일과 눈을 키우는 일',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. AI 안경 제재와 학교 AI 금지처럼 막는 규칙이 빠르게 늘어나는 사이, 학생들은 제대로 가르쳐 달라고 요구했고 AI 역량에 값이 매겨지며 격차도 벌어졌습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 10월 26일 – 30일 · 티움 위클리 제7호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요. 티움 사무국장 최주안입니다.</p>
      <p>혹시 이번 주에 이런 질문을 떠올려 보신 적이 있으신가요? &ldquo;시험장의 AI 안경은 어떻게 막아야 할까?&rdquo; &ldquo;우리 아이 학교는 AI를 어디까지 허용할까?&rdquo; &ldquo;아이가 나보다 AI에게 먼저 묻는다면 나는 무엇을 해야 할까?&rdquo; 이번 주 뉴스는 이 질문들로 가득했습니다. 닷새 치 기사를 모아 다시 읽어 보니, 결국 한 가지 물음으로 모였습니다. <strong>막는 것으로 충분할까요?</strong></p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-44.jpg" alt="일러스트 — 저녁 식탁에서 부모와 학생이 공책을 함께 보며 이야기를 나누고, 닫힌 노트북과 벗어 둔 안경이 곁에 놓여 있는 모습" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">안경은 규칙으로 막을 수 있습니다. 판단하는 눈은 곁에 앉아 함께 키웁니다.</p>
      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 38건, 해외 32건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">10/26(월)</text>
<rect x="78" y="20" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="35" text-anchor="middle">8</text>
<rect x="359.1" y="20" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="35" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">10/27(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">10/28(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">10/29(목)</text>
<rect x="78" y="122" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="137" text-anchor="middle">8</text>
<rect x="359.1" y="122" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="137" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">10/30(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 미국 학교에서는 AI 도구에 대한 규제와 반발이 커지고, 한국은 청소년부터 시니어까지 전 세대 AI 리터러시 콘텐츠 확산에 속도를 내고 있습니다.</li>
        <li><strong>화</strong> — 국내는 교육청과 지자체가 공공 AI 교육과 성인 실용 교육을 넓히는 가운데 '수능 AI 안경' 같은 오남용 문제가 불거졌고, 해외는 빅테크 주도의 학교 AI 보급에 학생·학부모·정치권이 제동을 걸었습니다.</li>
        <li><strong>수</strong> — 시험장의 AI 안경부터 뉴욕시의 금지, 테네시의 협력 모델까지, 세계가 &ldquo;AI를 막을 것인가, 가르칠 것인가&rdquo;의 갈림길에서 서로 다른 답을 내놓고 있습니다.</li>
        <li><strong>목</strong> — AI 안경 부정행위, 채용시장의 'AI 리터러시 프리미엄', 빅테크의 교실 진입 논란까지, 질문은 하나로 모입니다. AI를 어떻게 책임 있게, 격차 없이 가르칠 것인가.</li>
        <li><strong>금</strong> — 국내는 AI 리터러시와 스마트기기 과의존 대응이 교육청·지자체의 의제로 떠올랐고, 해외는 학생을 AI의 주도자로 키우는 교육과 K-12 AI 가이드라인 정착이 공통 흐름이 되었습니다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>막는 규칙이 먼저 움직였습니다</strong> — 수능을 앞두고 가장 많이 오르내린 말은 'AI 안경'이었습니다. 교사의 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE9kcExDRjRVU3FEYWsyTGRqRlFHX0M0Vy1vTUdBNnZ3TllhUnJSUHBJNG1YVXpPRWdmYU9nWENEOHBnX0Y4LUU4U2wzenFQZnVLR29sVE1lVlN1VXhsd2VESNIBYEFVX3lxTE9kcExDRjRVU3FEYWsyTGRqRlFHX0M0Vy1vTUdBNnZ3TllhUnJSUHBJNG1YVXpPRWdmYU9nWENEOHBnX0Y4LUU4U2wzenFQZnVLR29sVE1lVlN1VXhsd2VESA?oc=5" target="_blank" rel="noopener">82%가 수능·모의고사에서 AI 안경을 식별하기 어렵다</a>고 답했고, 교육부는 <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBsVlNqYTBsTVdEczRnYVBMa2c4ZG0zYXVxNGg5cUVHdFZKcWRSNDJKRWc2M3dYTjJaQTFnZEVXR3VCZWZidjI5NVg4Skd6SHQtSno5YVVFM2dLbTQ?oc=5" target="_blank" rel="noopener">형사고발과 응시자격 정지 3년이라는 강화된 제재</a>를 발표했습니다. 해외도 비슷합니다. 뉴욕시 공립학교는 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxPQVFUVERKNGMyTDlwWUQ2Z29SYldYc1pyRHZvZHNFXzhsRFVROWE2T05vZ3lfLUE3Nm5tYWtxbU9fZVhIMUNXWFZ0aktrTHBUNHlFQll2QW94ZGdBbWFUT0tUcElMT1NMb2VkNDM3NkN4ZGYtb3E0eThhVHhsbkZkZEJLM2RSM2d1M3piNThHQWp4QzRDZjJfdl9qM0nSAaIBQVVfeXFMTl9KZ3YzOW9vdV9PcWhjTmV6bDZxTjZZYmRtZmNKdXRaenlXbEhETXZrRXVPdFJFZFNlcUM3WTZwRl9KS3VMWndXZS04NW53Vy1rUlFiWlkyRThhamNiVEg5bEdrOFBGYXFpelNnRUtLN2hLUWxxZjZoekhueHRjLUJ4aVJrNEFqSWtDUnNTVDlJSkxXM043R1lDbFdBME13ZHJ3?oc=5" target="_blank" rel="noopener">중학교까지 학생의 AI 사용을 금지</a>하는 정책을 시행합니다. 그런데 다른 길을 고른 곳도 있습니다. 에스토니아는 <a href="https://news.google.com/rss/articles/CBMiZkFVX3lxTE11cDdrVHBjdUpxR28zZ3BhbjlLYXVCTF80XzFBVlF6VmZJSHlLZzlsVnd2WHp6WHAtdU9GeG8tcnRGcnJIUS01MG1QaFpCVEdGR0dHM1g1OHY3ME1LQzdfOTNxNHRnZw?oc=5" target="_blank" rel="noopener">금지하는 대신 활용 구조를 설계</a>하고 있고, 텍사스 학교들은 <a href="https://news.google.com/rss/articles/CBMiowFBVV95cUxQb3IzaDhaY3Ywc1VoOEVmSkFoN1EzOTJPaDYzSWRKYzBUZW4yZmFCWTB3dTBiaVRzU0R2TE1YdTdKZnlQNm9aNkxwWlloLUN1YzB5M1ZfVHh1RTZ2bVQ2RU05a3JLbjhQNjRNVDV4NF9TZkdGcW9yMDBDZXlpU3BpYTctckR2MTE3bkVuLTdPbGNvNk02Um5vVHRCdlJMa1FsR0lR?oc=5" target="_blank" rel="noopener">AI가 학습을 대체하지 않고 보완하는 방식</a>을 넓혀 가고 있습니다. 같은 고민 앞에서 답이 갈린 한 주였습니다.<br/><br/></li>
        <li><strong>어른은 치우자 하고, 학생은 가르쳐 달라고 합니다</strong> — 구글이 학교에 AI 도구를 적극 들여오자 <a href="https://news.google.com/rss/articles/CBMivwFBVV95cUxONHBjNXQ2cTBrbXE0dmpEYTVZU3NjdUE5V212cnhveW1BX3pGSnNYUS1iUjNURTlYS005QkZibmhsMkwxY3lBYko5RklPcHlOUXlRcENvakx2dE9GYXFSNnk0Q2FjS2xiWFpzLUVSVVRJUTE4d3JvamUwT2xHeFVXLV9BSTIxc1BLaHpEZzBEZ3hiX2VXek5jUmR6Rlk2a3Q3WktMWnRGN2FZelhiQ3ZjRlZQT3BreVdHX3VHcDQ2WQ?oc=5" target="_blank" rel="noopener">학생들은 그 확산이 지나치다고 지적</a>했습니다. 실리콘밸리의 테크 업계 부모들은 <a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxObU9iYUhYRFBtWGtacnFPMDFsYkpsdHZrNDk4by1MQlpuVzQ0U0RydmxnMFA4bEVOU1RqSnVUaXZVdFVJSkoyYnJnaXpRclZ1X1h5YWdmOTY4QzB0QXVmNnhiR2NKTC1YRjFvanJ5bE5HVWZ2cWQwazdZRGFzdkhPQXdmZVVXWmlhYjBLY1BMdG1hZEw2TVlqTXFHVGJsbGdtWXc?oc=5" target="_blank" rel="noopener">자신이 만든 기술을 자녀 학교에서는 빼 달라</a>고 요구하고 있습니다. 그런데 같은 주에 미국 학생들이 <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxOTTBHdXRwX2lVWV9hNXN0VzhyaEpNTEtqSUdQLU5RekVqalAxVGJ3NldrSkRnUTBxSmtVeXdpVFJjV05KMVV1SVlNUnBwZTZHUThQQWFUMWYzZ21CY2tTVjRRNVFvdjgyQ1N0MmEwcVVieEFGME43bVY1TUkzNTNKV0k3b2dHLVFEZ2JtejlzLV9KNXB0bWNzcFNBLUlMQ29K?oc=5" target="_blank" rel="noopener">목적 있는 기술 활용과 AI 리터러시 교육을 학교에 직접 요구</a>한다는 소식도 나왔습니다. 칼럼 하나는 <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQMDlpbHhlZGFnS0JUV1Y1bXMtVkpiTER1bUJZQnhjeFAzMWRoWjJmVEVSQ2NTem5PSWl3M2o1ZTJMemlUQW90VG1uWEhPaFNjdDhlaVV0TjhMRlpFZEYwTGZ3ZUFxemhoVE5qdW9nYVN5VHcwVVp0TUk1alRiTlU4Zzk0Wmg0djl6N0N0Mmx1MnBFN0psRVVERlp0OF9SNTJW?oc=5" target="_blank" rel="noopener">학생을 AI의 '승객'이 아니라 '운전자'로 키워야 한다</a>고 주장했습니다. 국내에서는 <a href="https://news.google.com/rss/articles/CBMifEFVX3lxTE1JYmZXZzF2SXc2TFc4ZjR4WEh5Y0F6T1J6M3Noc3hBa2RNTFMtV2lVTHVCLWJwWWJIaVE0eTVnTzhKX2tESU9EOVFFRERJT0hqWkdrRzRLQzdjSktfX0NRN3NCRmoycEtuYmotTktzanlWRGhJTUVnbko2cW4?oc=5" target="_blank" rel="noopener">아이들이 부모보다 AI에게 먼저 묻는 현상</a>을 다룬 글이 실렸습니다. 학생들이 거부하는 것은 배움이 아니라, 설명 없이 쥐여 준 도구일지 모릅니다.<br/><br/></li>
        <li><strong>역량에는 값이 매겨지고, 격차는 벌어집니다</strong> — 하반기 공채에서 AI 활용 역량을 점검하는 흐름이 번지면서 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE55Ty1veWhBeXRnbFoxOEtpaEtTZXlhV1AzWngzZl85RFJvNFlzQWZOY2Z3bjVnUjE2eVRSalRFckQydHBHekNVWURucGZqcGp3aFV5a1ptWHdleUxpdEVKaTB6emxCMUdjLU10aA?oc=5" target="_blank" rel="noopener">인크루트 AI 리터러시 서비스 결제가 전월보다 50% 늘었습니다</a>. 링크드인 데이터에서는 <a href="https://news.google.com/rss/articles/CBMijgFBVV95cUxQdXpxSVpZRmZQVDJqbkp3MmoxQXFneG41TzRDYk03SG1kZVZEU0NEVmhVRE5CRzA1RDVfeU85VVgtVHRibFRwejVMTXNxYVFTb2pZR3RtZ1lzT2pIWmFqWHhXMXowRFlLaWRrX25BcXdzWjN4NXFjclhSZDZ3c0ppQmJLd2dTT3hDREtnd2VR?oc=5" target="_blank" rel="noopener">AI 리터러시 역량을 가진 회원의 채용 가능성이 78% 더 높게</a> 나타났습니다. 반대편 소식도 있었습니다. AI에 많이 노출된 직종에서 고용 격차가 커지면서 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE1SbmVkaUZ2QzFfc2c1TlBfTV9iMkx1VmJWV0FabjNYTURiSVd1eXRVaXdneVdHQVZkN0FJdDgwRmhYQWNkZk5hN0NKRjRSNTlZaTdzNWMydVVxa1N1UmFVNTh6N2JFWjVpeVHSAW5BVV95cUxOZkQwckVpUnctcFlpZ0E0SGQ0bEtrcDA1N0Q4NEZtMnFjeUtid1YzNDBwbmJUSVZDN1k2QlNQQ0dtUGExZFlGa0QtYlVHelRpQmtrcGtCYXg4YnJUZzdpRTJNbHJCMWdBbjdZMERVdw?oc=5" target="_blank" rel="noopener">고졸 이하 여성의 고용률이 9.5%포인트 줄었습니다</a>. 사교육 시장에는 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE01M08wY253SnZ1X2hUVG1peFBvMnNsbTBaODRDRGU0TFZVcXV3RzV5andrOFYxLVVaeWhsTDh0akNkTFItTHBCWEhGc2RYWXJ3WG5lMXQyRm9qN2pUYzY1dXg2TFlGN0RHdUpJ?oc=5" target="_blank" rel="noopener">유아 대상 300만원대 AI 캠프</a>까지 등장했습니다. 배움이 기회가 될수록, 그 기회에 닿지 못하는 사람이 누구인지도 함께 물어야 합니다.</li>
      </ul>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">20</text>
<text class="lb" x="140" y="59" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="45" width="236.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="394.5" y="59">11</text>
<text class="lb" x="140" y="89" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="75" width="193.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="351.5" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="105" width="150.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="308.5" y="119">7</text>
<text class="lb" x="140" y="149" text-anchor="end">격차·형평</text>
<rect x="150" y="135" width="150.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="308.5" y="149">7</text>
<text class="lb" x="140" y="179" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="165" width="129.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="287.0" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="195" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="209">5</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="239">5</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>정책·가이드라인</strong>으로 20건이었습니다. 지난주 12건에서 크게 늘어 첫째가 되었습니다. <strong>리터러시 제도화</strong>도 8건에서 11건으로 늘었습니다. 반대로 지난주 첫째였던 <strong>교사·리더의 역할</strong>은 13건에서 6건으로 절반 넘게 줄었습니다. 사고력·정서·의존 경고 9건, 현장·체험·진로 7건, 격차·형평 7건, 기업·직장 AI교육 5건, 안전·개인정보 5건이 뒤를 이었습니다. 숫자가 보여 주는 것은 분명합니다. 이번 주에는 사람보다 규칙이 더 많이 다뤄졌습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>안경은 규칙으로 막을 수 있지만, 판단하는 눈은 사람이 곁에서 함께 키워야 합니다.</strong></p>
      <p>규칙이 필요 없다는 말이 아닙니다. 시험의 공정함을 지키는 일은 꼭 필요합니다. 다만 규칙은 시작이지 끝이 아닙니다. 규칙은 밖에서 막아 주지만, 판단은 안에서 자라기 때문입니다.</p>
      <p>예를 들어 같은 반에 두 학생이 있다고 해 봅시다. 한 학생은 &ldquo;걸리면 3년 동안 수능을 못 본다&rdquo;는 생각으로 AI 안경을 쓰지 않습니다. 다른 학생은 &ldquo;그건 내 실력이 아니다&rdquo;라는 생각으로 쓰지 않습니다. 겉으로 보이는 행동은 똑같습니다. 그러나 감독관이 없는 자리에서 두 학생은 달라집니다. 앞 학생에게는 규칙이 있고, 뒤 학생에게는 기준이 있습니다. 교육이 키워야 할 것은 바로 이 기준입니다.</p>
      <p>저 역시 이번 주 기사를 읽으며 먼저 &ldquo;어떻게 막을까?&rdquo;를 떠올렸습니다. 그러다 지난 10월 7일 <a href="news.html#news-aischool-2-review">AI 수다방 두 번째 시간</a>이 생각났습니다. 그날 참석자들의 질문은 기능을 넘어 이렇게 이어졌습니다. &ldquo;AI에게 어디까지 맡겨도 될까요?&rdquo; 우리는 정답을 하나로 정하지 않았습니다. 대신 각자의 기준을 세워 보았습니다. 첫 답은 언제나 초안입니다. 조언은 참고하고, 판단은 내가 합니다. 마지막 확인은 언제나 사람의 몫입니다. 기준은 규칙표가 아니라 마주 앉은 대화에서 세워집니다.</p>
      <p style="margin:22px 0 6px;"><img src="assets/images/news/sudabang2-01.jpg" alt="AI 수다방 두 번째 시간 — 북카페에 둘러앉아 이야기를 나누는 참석자들" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">10월 7일, AI 수다방 두 번째 시간. 참가자 얼굴은 개인정보 보호를 위해 가렸습니다.</p>
      <p>그래서 이번 주에는 가정이나 일터에서 한 가지만 해 보시면 좋겠습니다. 곁에 있는 사람에게 이렇게 물어보십시오. &ldquo;AI에게 맡기지 않고 꼭 내가 직접 하고 싶은 일은 무엇인가요?&rdquo; 답이 바로 나오지 않아도 괜찮습니다. 그 질문을 함께 나누는 것이 기준을 세우는 첫걸음입니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxPQVFUVERKNGMyTDlwWUQ2Z29SYldYc1pyRHZvZHNFXzhsRFVROWE2T05vZ3lfLUE3Nm5tYWtxbU9fZVhIMUNXWFZ0aktrTHBUNHlFQll2QW94ZGdBbWFUT0tUcElMT1NMb2VkNDM3NkN4ZGYtb3E0eThhVHhsbkZkZEJLM2RSM2d1M3piNThHQWp4QzRDZjJfdl9qM0nSAaIBQVVfeXFMTl9KZ3YzOW9vdV9PcWhjTmV6bDZxTjZZYmRtZmNKdXRaenlXbEhETXZrRXVPdFJFZFNlcUM3WTZwRl9KS3VMWndXZS04NW53Vy1rUlFiWlkyRThhamNiVEg5bEdrOFBGYXFpelNnRUtLN2hLUWxxZjZoekhueHRjLUJ4aVJrNEFqSWtDUnNTVDlJSkxXM043R1lDbFdBME13ZHJ3?oc=5" target="_blank" rel="noopener">뉴욕시 공립학교, 중학교까지 AI 사용 전면 금지</a> <span style="color:#718096;font-size:.86em;">· ABC News · 10/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBsVlNqYTBsTVdEczRnYVBMa2c4ZG0zYXVxNGg5cUVHdFZKcWRSNDJKRWc2M3dYTjJaQTFnZEVXR3VCZWZidjI5NVg4Skd6SHQtSno5YVVFM2dLbTQ?oc=5" target="_blank" rel="noopener">교육부, AI 안경 수능 부정행위 땐 '형사고발'…응시자격 정지 3년으로 강화</a> <span style="color:#718096;font-size:.86em;">· 경기일보 · 10/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE9kcExDRjRVU3FEYWsyTGRqRlFHX0M0Vy1vTUdBNnZ3TllhUnJSUHBJNG1YVXpPRWdmYU9nWENEOHBnX0Y4LUU4U2wzenFQZnVLR29sVE1lVlN1VXhsd2VESNIBYEFVX3lxTE9kcExDRjRVU3FEYWsyTGRqRlFHX0M0Vy1vTUdBNnZ3TllhUnJSUHBJNG1YVXpPRWdmYU9nWENEOHBnX0Y4LUU4U2wzenFQZnVLR29sVE1lVlN1VXhsd2VESA?oc=5" target="_blank" rel="noopener">중고교 교사 82% "수능·모의고사서 AI안경 식별 어려워"</a> <span style="color:#718096;font-size:.86em;">· 연합뉴스 · 10/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZkFVX3lxTE11cDdrVHBjdUpxR28zZ3BhbjlLYXVCTF80XzFBVlF6VmZJSHlLZzlsVnd2WHp6WHAtdU9GeG8tcnRGcnJIUS01MG1QaFpCVEdGR0dHM1g1OHY3ME1LQzdfOTNxNHRnZw?oc=5" target="_blank" rel="noopener">에스토니아의 'AI 도약'…금지 대신 설계</a> <span style="color:#718096;font-size:.86em;">· 이로운넷 · 10/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiowFBVV95cUxQb3IzaDhaY3Ywc1VoOEVmSkFoN1EzOTJPaDYzSWRKYzBUZW4yZmFCWTB3dTBiaVRzU0R2TE1YdTdKZnlQNm9aNkxwWlloLUN1YzB5M1ZfVHh1RTZ2bVQ2RU05a3JLbjhQNjRNVDV4NF9TZkdGcW9yMDBDZXlpU3BpYTctckR2MTE3bkVuLTdPbGNvNk02Um5vVHRCdlJMa1FsR0lR?oc=5" target="_blank" rel="noopener">텍사스 학교들, AI로 학습을 대체하지 않고 보완하는 방식 확산</a> <span style="color:#718096;font-size:.86em;">· GovTech · 10/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMivwFBVV95cUxONHBjNXQ2cTBrbXE0dmpEYTVZU3NjdUE5V212cnhveW1BX3pGSnNYUS1iUjNURTlYS005QkZibmhsMkwxY3lBYko5RklPcHlOUXlRcENvakx2dE9GYXFSNnk0Q2FjS2xiWFpzLUVSVVRJUTE4d3JvamUwT2xHeFVXLV9BSTIxc1BLaHpEZzBEZ3hiX2VXek5jUmR6Rlk2a3Q3WktMWnRGN2FZelhiQ3ZjRlZQT3BreVdHX3VHcDQ2WQ?oc=5" target="_blank" rel="noopener">Google, 학교에 AI를 밀어붙이다…학생들 "도가 지나치다"</a> <span style="color:#718096;font-size:.86em;">· WSJ · 10/27</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxObU9iYUhYRFBtWGtacnFPMDFsYkpsdHZrNDk4by1MQlpuVzQ0U0RydmxnMFA4bEVOU1RqSnVUaXZVdFVJSkoyYnJnaXpRclZ1X1h5YWdmOTY4QzB0QXVmNnhiR2NKTC1YRjFvanJ5bE5HVWZ2cWQwazdZRGFzdkhPQXdmZVVXWmlhYjBLY1BMdG1hZEw2TVlqTXFHVGJsbGdtWXc?oc=5" target="_blank" rel="noopener">실리콘밸리 부모들, 자녀 학교에서 '자신이 만든 기술' 빼달라 요구</a> <span style="color:#718096;font-size:.86em;">· The Guardian · 10/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxOTTBHdXRwX2lVWV9hNXN0VzhyaEpNTEtqSUdQLU5RekVqalAxVGJ3NldrSkRnUTBxSmtVeXdpVFJjV05KMVV1SVlNUnBwZTZHUThQQWFUMWYzZ21CY2tTVjRRNVFvdjgyQ1N0MmEwcVVieEFGME43bVY1TUkzNTNKV0k3b2dHLVFEZ2JtejlzLV9KNXB0bWNzcFNBLUlMQ29K?oc=5" target="_blank" rel="noopener">학생들, AI 리터러시와 목적 있는 기술 활용 교육을 요구하다</a> <span style="color:#718096;font-size:.86em;">· GovTech · 10/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQMDlpbHhlZGFnS0JUV1Y1bXMtVkpiTER1bUJZQnhjeFAzMWRoWjJmVEVSQ2NTem5PSWl3M2o1ZTJMemlUQW90VG1uWEhPaFNjdDhlaVV0TjhMRlpFZEYwTGZ3ZUFxemhoVE5qdW9nYVN5VHcwVVp0TUk1alRiTlU4Zzk0Wmg0djl6N0N0Mmx1MnBFN0psRVVERlp0OF9SNTJW?oc=5" target="_blank" rel="noopener">학생을 AI의 '승객'이 아닌 '운전자'로 가르칠 때</a> <span style="color:#718096;font-size:.86em;">· The 74 · 10/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMifEFVX3lxTE1JYmZXZzF2SXc2TFc4ZjR4WEh5Y0F6T1J6M3Noc3hBa2RNTFMtV2lVTHVCLWJwWWJIaVE0eTVnTzhKX2tESU9EOVFFRERJT0hqWkdrRzRLQzdjSktfX0NRN3NCRmoycEtuYmotTktzanlWRGhJTUVnbko2cW4?oc=5" target="_blank" rel="noopener">[디지털 리터러시] 부모보다 AI 찾는 아이들</a> <span style="color:#718096;font-size:.86em;">· 부산일보 · 10/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE55Ty1veWhBeXRnbFoxOEtpaEtTZXlhV1AzWngzZl85RFJvNFlzQWZOY2Z3bjVnUjE2eVRSalRFckQydHBHekNVWURucGZqcGp3aFV5a1ptWHdleUxpdEVKaTB6emxCMUdjLU10aA?oc=5" target="_blank" rel="noopener">하반기 공채에 AI 역량 점검 열풍…인크루트 AI 리터러시 결제 50%↑</a> <span style="color:#718096;font-size:.86em;">· 한경매거진 · 10/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMijgFBVV95cUxQdXpxSVpZRmZQVDJqbkp3MmoxQXFneG41TzRDYk03SG1kZVZEU0NEVmhVRE5CRzA1RDVfeU85VVgtVHRibFRwejVMTXNxYVFTb2pZR3RtZ1lzT2pIWmFqWHhXMXowRFlLaWRrX25BcXdzWjN4NXFjclhSZDZ3c0ppQmJLd2dTT3hDREtnd2VR?oc=5" target="_blank" rel="noopener">링크드인, AI 리터러시 역량 보유자 채용 가능성 78% 높아</a> <span style="color:#718096;font-size:.86em;">· PPC Land · 10/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE1SbmVkaUZ2QzFfc2c1TlBfTV9iMkx1VmJWV0FabjNYTURiSVd1eXRVaXdneVdHQVZkN0FJdDgwRmhYQWNkZk5hN0NKRjRSNTlZaTdzNWMydVVxa1N1UmFVNTh6N2JFWjVpeVHSAW5BVV95cUxOZkQwckVpUnctcFlpZ0E0SGQ0bEtrcDA1N0Q4NEZtMnFjeUtid1YzNDBwbmJUSVZDN1k2QlNQQ0dtUGExZFlGa0QtYlVHelRpQmtrcGtCYXg4YnJUZzdpRTJNbHJCMWdBbjdZMERVdw?oc=5" target="_blank" rel="noopener">'AI 노출 직종' 고용격차 확대…고졸 이하 여성 -9.5%</a> <span style="color:#718096;font-size:.86em;">· 넷제로뉴스 · 10/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE01M08wY253SnZ1X2hUVG1peFBvMnNsbTBaODRDRGU0TFZVcXV3RzV5andrOFYxLVVaeWhsTDh0akNkTFItTHBCWEhGc2RYWXJ3WG5lMXQyRm9qN2pUYzY1dXg2TFlGN0RHdUpJ?oc=5" target="_blank" rel="noopener">AI 교육 열풍에 사교육 시장 확대…유아 대상 300만원대 캠프까지 등장</a> <span style="color:#718096;font-size:.86em;">· 서울뉴스통신 · 10/30</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },


  {
    id:      'wk-2026-43',
    issue:   6,
    period:  '2026-10-19/2026-10-23',
    label:   '2026년 10월 19일 – 23일',
    title:   '제6호 — 잠시 멈춤, 그리고 더 넓은 교실',
    summary: '이번 주 국내외 AI·교육 뉴스 67건. 국내외에서 AI교육의 속도를 늦추고 효과와 기준부터 묻자는 목소리가 커졌고, 그 짐이 교사에게 몰리는 사이 학부모·시니어·장애인으로 배움의 자리가 넓어졌습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 10월 19일 – 23일 · 티움 위클리 제6호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요.</p>
      <p>티움 사무국장 최주안입니다. 10월 넷째 주였습니다. 국내외에서 AI교육의 속도를 잠시 늦추고 기준부터 세우자는 목소리가 함께 나왔고, 수능을 앞두고 그 부담이 교사에게 몰리는 모습도 보였습니다. 한 주치 뉴스를 모아 다시 읽어 보았습니다.</p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-43.jpg" alt="일러스트 — 가을 오후 동네 사랑방의 둥근 탁자에 할머니, 어머니, 학생, 선생님이 둘러앉아 닫힌 노트북을 앞에 두고 서로 이야기를 나누는 모습" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">화면을 열기 전에 먼저 둘러앉습니다. 멈춘 자리에서 곁에 있는 사람이 보입니다.</p>
      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>67건</strong>의 기사를 읽었습니다. 국내 35건, 해외 32건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">10/19(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">10/20(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">10/21(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">10/22(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="175.7" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="411.9" y="137" text-anchor="middle">5</text>
<text class="lb" x="509.7" y="137">12건</text>
<text class="lb" x="68" y="171" text-anchor="end">10/23(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="429.4" y="171" text-anchor="middle">6</text>
<text class="lb" x="544.9" y="171">13건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 교사·학부모·대학·기업 모두 AI를 이미 일상적으로 쓰고 있지만, 정책·윤리·형평성에 대한 이해와 제도는 그 속도를 따라가지 못하고 있다—격차를 메우는 "교육"이 다음 기회다.</li>
        <li><strong>화</strong> — 한국과 해외 모두 'AI를 가르칠지'를 넘어 '제대로, 안전하게, 측정 가능하게 가르치고 있는지'를 묻기 시작했다—예산·정책·효과성 격차가 티움이 파고들 틈이다.</li>
        <li><strong>수</strong> — 국내외 모두 AI교육 확산 속도가 빨라지는 동시에 보안사고·학생들의 반발·효과성 논란 등 "속도조절"을 요구하는 목소리가 함께 커지고 있다 — 티움이 강조해온 비판적 리터러시 교육의 설 자리가 넓어지고 있다.</li>
        <li><strong>목</strong> — 국내는 지자체·대학이 AI 교육·리더십 사업을 경쟁적으로 확장하는 반면, 해외 선진국은 학교 현장에서 AI 전면 도입을 멈추고 거버넌스·원칙부터 세우는 '신중 모드'로 전환하고 있다 — 티움의 메시지도 '속도'보다 '기준과 사람 중심'으로 잡아야 할 때다.</li>
        <li><strong>금</strong> — 국내외 모두 AI 교육의 초점이 '도구 사용법'에서 '함께 사고하는 역량'으로 옮겨가고 있으며, 성인·청소년 교육 현장은 기대만큼의 효과와 부작용 사이에서 균형점을 찾는 중이다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>잠시 멈추고 기준부터 묻자는 목소리</strong> — 국내에서는 'AI 선도학교'에 맞서 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE1pOVd0cTBSRGN4ajg3NExKUmh6bG9VcnVxV2NOc1ktNjZtWEZhZ3ZtSnZzcU9ibFpWZ0Y1Z3dIckc5TGcxdFBJOTk3emtkNUU3T1lTTHItczZhbzhIdG1EMUM4M1FzRXdSN3U1TnRfblrSAXBBVV95cUxNaTlXdHEwUkRjeGo4NzRMSlJoemxvVXJ1cVdjTnNZLTY2bVhGYWd2bUp2c3FPYmxaVmdGNWd3SHJHOUxnMXRQSTk5N3prZDVFN09ZU0xyLXM2YW84SHRtRDFDODNRc0V3Ujd1NU50X25a?oc=5" target="_blank" rel="noopener">'AI 멈춤학교'를 두자는 제안</a>이 나왔습니다. 국정감사에서는 대구교육청이 <a href="https://news.google.com/rss/articles/CBMiZEFVX3lxTFA5RGR5OWpFY05nbXc2d0NTV1lPZFhpT0cxUkJwaU5DaEp5ckp1VE1NNGcyakVZV1JCelJJY01pWDZmT3lRRTRxWFlQb1RuckhJd2dHN2hQdmVpNFlCZ3c3NnZNX1U?oc=5" target="_blank" rel="noopener">AI교과서 구독료로 45억 원을 쓴 것을 두고 교육 효과</a>를 묻는 공방이 오갔습니다. 서울시의회는 <a href="https://news.google.com/rss/articles/CBMickFVX3lxTE9Qc09UNlg2ajI4ZXA1TllsZ1BzbDl0SF9rUmgyNlVUZTFVRXJwU204NWpST3JlTEppNmJ4NE9hRnFTSVd5R2NSajRVaGNwNHc5aThDb2RSdWpmYUpfYnBpUDItNUhnUUNLanlha2R2V2dLdw?oc=5" target="_blank" rel="noopener">"AI 기술보다 학생 배움이 먼저"라는 원칙으로 학교 AI 교육 기준</a>을 만들기 시작했습니다.<br/><br/>해외도 비슷했습니다. 미국에서는 <a href="https://news.google.com/rss/articles/CBMipgFBVV95cUxPbXRNbUtpRlRIT3lSWExxZ2xBYWs0NkJLdWpndWRuN3NqRHJpd2VHeEpjaHlCRVZIdDh1TlczSF9YV2d2TzJweG5FekN2aXNxY05LR0tSTjl4R0dUYjdWck5fd0YwdXFJc25FUjlsTkhvQlZaYVMwQkFDX2J4QWFDOHRCZFhwNXRkWF9TcVhzNTdWTjJfaFFVZjZCM0QyOVEzdHpOVjR3?oc=5" target="_blank" rel="noopener">학교 내 AI 사용을 제한하려는 주가 늘고 있다</a>는 보도가 나왔고, NPR은 <a href="https://news.google.com/rss/articles/CBMirAFBVV95cUxQbHBMQmh3UVZSUzZ1OWh2d043Y3R6QVQ5V05nWU5iTmpwSmhkQTJ6VWF6cEZEUU1FSDNwUFItTmU0RUVsVU95Y0hiRmlYazByZWwxN2JoU0JvOUthVzZjVjhLTmtYSHNQUXRoVkFMQVZyNGlTcm1sSzFDQXFlTUNLaWprVWc1eTB2OFltQ1hMZERzanZ2M1FHVUQ1aEFNM3p1eFRoREk2OFhjMzN1?oc=5" target="_blank" rel="noopener">학교들이 AI 실험의 실제 효과를 측정하기 어려워한다</a>고 전했습니다. 뉴욕 라과디아 고등학교 학생들은 <a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxOakI4cVVoWmJFeTd6NnF5dzhuR09BTy05RmYtem9TczBiZG9ac3hvdlZHWm1zQmNjU2NQWmcwRTc4Y2NJbGp0a0dDT0Fva0hUVmdOaWJUdmtVMURDclMtbDdveEktTlRZbUpGMXU2TGx0RlVJMXFENW5COEtoQTZOZEJTZENsY0t2bnRITUdwT1gxRjRuWTcyVA?oc=5" target="_blank" rel="noopener">AI 도입에 반대하며 수업 거부 시위</a>를 벌였습니다. 미시간대는 <a href="https://news.google.com/rss/articles/CBMi1AFBVV95cUxPcm95MVNIYldzenhacTdNOUQ1SjJUUFd6aWZmTVFBUlZxQVZ2Q0V6UVNiQWlmZWZHX3duU1dZTFNPcUZNT0FkdUNINE0wYjV2ekhYdThNZllsS1I4SkgybXdzTWF2NE0xX3FyR2JGeWNYU192Zl9HQnZpS3lFTUhrRUVOX3BZS3hmM1hJRmZ0a0p3XzhTQ3FwQlRScXFYU2J0dkpmZ29yb2JWT3hDd2xfblhvaXlJS1h5OTJfYjFqNXJXSV9vMFdIVzVDb1lOSGw1dGFpVw?oc=5" target="_blank" rel="noopener">교육 내 AI 활용 원칙을 최종 확정</a>했습니다.<br/><br/>금요일에는 효과를 묻는 기사가 이어졌습니다. 뉴욕타임스는 <a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxNOWJJbVpnLUE0ZGdWcnVMOWFaM2VPbVJ0YjVfUkFrZGV4MWVIamo1V0FfX2tQUFNYbllYWk5mczhYTUUzWnY3cVlfMEpibm55Q1pQb05xUElNbWhSaWtGLTRSRWp4aFZGTHoxXzFxMUdUTWVkUE9XU0pqNUJIcG9PRzZ3?oc=5" target="_blank" rel="noopener">AI 기반 학교의 많은 학생들이 기대만큼 빠르게 배우지 못하고 있다</a>고 보도했습니다. 호주에서는 교실 AI 사용이 늘면서 <a href="https://news.google.com/rss/articles/CBMi7gFBVV95cUxPTTQ0Njg5UFdVZGJHM1FnYkxvLXFWOWtENldmTFRCWF8xN1BKUWp1RXhjWEh0ZDlPSDc3LTJlbm1QTHVTLXplMGhlSWkxRmQtSEVWV29aN0NOOXZJaHJzeW1wclpSYVJyQ2RXRGNjdFJHdjFWNHFnb1dZZFR1ZkkzWm1aSUt5UWtHbzdNaXdVMVlHbXJYUk1BXzdYY09OVmFMRkl4QjVFMUR3Z2llbElsck4yMVBqV1FCS3AxSXo3SU9oVmtGRTV5YkJreDhmbTNRSE9ONmV6VjFpb2FQN05FRlpIR1lwdkFIUmFCYURn?oc=5" target="_blank" rel="noopener">"곧 큰 반작용이 온다"는 우려</a>가 커졌고, 서울 중고생 설문에서는 <a href="https://news.google.com/rss/articles/CBMid0FVX3lxTFA5Y3hQNFdmN1NpMzVrZkhZVXRYMkRMR3VRMnZ3NGdqZ0ZiNGN3d19xeVoxeHFTQ1VtMVd4QUJiYVVEeVRVdW9sa2VQWU9rWWhwekNXU1R0X3ZxRkRTOXBzalFRb0NlUGE0TG1HNzdpcEVLZ01rd1Zj?oc=5" target="_blank" rel="noopener">57%가 AI로 생각하는 능력이 줄어든 것 같다</a>고 답했습니다. 같은 날 휴스턴 교육구는 <a href="https://news.google.com/rss/articles/CBMisAFBVV95cUxOXzhnZFFPU3ZNUzQyX3N1THhFSEpzOEp2Nk45T2FsNWNpWkNNczZmNG03YWlMdjBXb0JfazVYQkk4alBGNzRzTk1Rd0FLcUZGZVY5RHhoTjVfX21JZXNHSW5YRndOMnJlN1c2Q0FrTWdISHB2UG1nbFVsQUZYdWFQNDRGV19Zck9tMGFBdkdPMXZGd3N3NWYwUjJ5c0syS2xSalpqZ1VEaEJfNzZWZ2dHVQ?oc=5" target="_blank" rel="noopener">AI 중심 학교를 25곳 더 늘리기로</a> 했습니다. 더 빨리 들이기보다, 무엇을 위해 쓰는지 먼저 정하자는 흐름입니다.<br/><br/></li>
        <li><strong>정책은 위에서, 짐은 교사에게</strong> — 교사 절반 이상이 매주 AI를 쓰지만 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE9iLTA1NFZKdXBPNng3NjAzSWo0N3pxODZxT09rMFF5QUpFY0hBVHVrMDkyLUdkaVk4UXZVWl9OYXFtdUQ5ZnNydzhPT0dTdHVxb3k3YXYwLXE0Z9IBX0FVX3lxTE4wcjdITWpnMnZPRmo3RU8zZVpGdkc4WVJaVEI4S1ZiUDRobFJyR1UyUG1yQmVlYmJjeDBaR25QZnFTVzA5NU5ZdnhhRlR4RTEtel9acUFUZkZfSG1Sb09z?oc=5" target="_blank" rel="noopener">관련 법·정책을 안다고 답한 교사는 17%</a>였습니다. 그런데 <a href="https://news.google.com/rss/articles/CBMiUEFVX3lxTFBuYTJFdEdqcGYxVUVLVGFXS0lnRnZEVjlWTUJKbnRmYzh4M3dBd3JGY0hJd0QxaXlrTlRaLWhrVS1sVUNrS0FYMDQxYUZIbjh6?oc=5" target="_blank" rel="noopener">교사 AI 교육 역량 예산은 2년 사이 2,719억 원에서 982억 원으로 줄었습니다</a>. 교총은 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE94aHdoc19xMVBtdjNKamgwVHQ5aDJOdzItU2JXRW5RbklIc19ZNjdjaU8xaklXU3lYZnhiWmI4dHdDcDhWNExCU3dhc2ZsVzFqNFVBNy1DMXBWQQ?oc=5" target="_blank" rel="noopener">마이크로소프트와 손잡고 교원 AI 역량 강화</a>에 나섰습니다.<br/><br/>수능을 앞두고 'AI 안경'도 교사의 몫이 되었습니다. 교육부는 <a href="https://news.google.com/rss/articles/CBMiZkFVX3lxTE8xaU10QTY1Wk1aTlVSMnFKWVgxUU0wY3NNZk0wZklHVnZxSFB3RHVhUXg3VHczOXByTmYwVjR4RGRtREZPNUJWTzFKdVMxaU5nbTFJTEdmVHp3VlhvNVBIeFkzcl9Ydw?oc=5" target="_blank" rel="noopener">감독 강화 공문을 보내면서 구체 감독 방법은 공개하지 않았고</a>, 교원단체는 <a href="https://news.google.com/rss/articles/CBMi4wFBVV95cUxPU0FLWUtyQ2VRbjZjZXgzdEJNZVhlOTJFZDZUd1cxa2l0azIwX2dfZDNoMjVtWTQyMHBwdDUyWG0xLThXZGJwdUluUklScEhNdGlrcHBOb1hJai1JdjJ5RV9rT1B3TktuZmJ5MGt3VXRST1hLY1VrOFZQY0E0dWFjWXFzYUt5bUllN0tmQWJRTk8ycEFrSzBxdkJrMVFWeXNOWHZHRk1nWnlHOVdNZGxETjloVnBwMU9Ma3pfMEtuTVJrbHlrUjlpVDQ0SHM5RzlnemFWa1IyUV9JMW03eTVSUkY2cw?oc=5" target="_blank" rel="noopener">부정행위 판단을 감독관에게 떠넘기는 과도한 부담</a>이라며 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE4wME85VW5SQld4TkNmZ3hwSTZUajd6OF9qVWlOQVZDQ25lOWxQOU92UU9RUnBxT055YmpuamphTEFLX29uZHNoSk1tQ1V5S1lVeUVEX0pXQUFNTlllNl9zM3RWaDBzQzl6N2c?oc=5" target="_blank" rel="noopener">일제히 반발</a>했습니다. 금요일에도 <a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE1ZRDVsbkhNX0RJQmpNME5fRnFGV3A2QVdhYXNDQ240Wjl5YXphdkV1ZldjeU0wd3V3UzlCTzZBUW1mUnpLcjMxZ1Y0Wm1LLTdxMHctc0MxdEsydFlBdl9fb1hRcmlvLVVBa3ZtRVFPc9IBb0FVX3lxTE1ZRDVsbkhNX0RJQmpNME5fRnFGV3A2QVdhYXNDQ240Wjl5YXphdkV1ZldjeU0wd3V3UzlCTzZBUW1mUnpLcjMxZ1Y0Wm1LLTdxMHctc0MxdEsydFlBdl9fb1hRcmlvLVVBa3ZtRVFPcw?oc=5" target="_blank" rel="noopener">커지는 수능 감독관 부담</a>을 다룬 기사가 나왔습니다. 리더를 세우는 움직임도 있었습니다. 경기도교육청은 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE1weGJhb0FmUHhXby1RYmh2ZFUzNFI3RThIUVZqajBSdjBjcmVISGJqOHo4dFJiRkVTVlRSb2RjeFc0OFNZSktGWDFndU15SXdOQkNQd1FDSjF3OThNTFdzY2xrTE9PZ05ibFR2Ug?oc=5" target="_blank" rel="noopener">숙련기 교장 70명에게 AI·디지털 리더십 연수</a>를 열었습니다. 미국 메릴랜드의 대학들도 <a href="https://news.google.com/rss/articles/CBMif0FVX3lxTE1YbTJveTVtaHg5TVRJX01KYXc5OEYxdUtwVzJqMGRvVG95amtwLUNxeVVhaWJhX0hVckdJRTN2WUZrajdRczFRbEdrZHh0MmM1bXhmV2pnTGJFd2tER1pvcHJ5amZWZDRlOC03elRzR0FkemZpemo4UnBXUmtGUWc?oc=5" target="_blank" rel="noopener">AI 사용 규칙을 교수 개인의 재량에 맡기고 있다</a>고 합니다. 기준이 비어 있는 자리를 결국 현장의 한 사람이 메우고 있습니다.<br/><br/></li>
        <li><strong>배움의 자리가 넓어지고 있습니다</strong> — 이번 주에는 학교 밖 이야기가 많았습니다. 수원교육지원청은 <a href="https://news.google.com/rss/articles/CBMiRkFVX3lxTE11d0dFVUpTaVl6VkRQQldvOXZGT1VFeV83NFFlTmF5anZPVXVWa3oyVVlDQkpXbWg1UXRKRWczdEtpM2VTdkE?oc=5" target="_blank" rel="noopener">학부모 대상 AI·디지털 리터러시 특강</a>을 열었고, 수원 세류3동 새마을문고는 <a href="https://news.google.com/rss/articles/CBMiekFVX3lxTE5RUjRWQ2lITkZ5QkVJdm9kZVczZTczOVBHTWlvekNiMEF1a0ZRSWpNendic3ZaQTlYSm9aUE1hd3dLdmtEeHdiRW5QTURZZnhDNlZQbEptcDRoRXBvNExpeHlVUFhxMmN0NU5JUzBkeVRVc3FKWFl3SWhn?oc=5" target="_blank" rel="noopener">시니어 맞춤형 AI 교육</a>으로 주민들의 디지털 자신감을 높였습니다. 카카오 임팩트재단은 <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTFBZRXBJVzdyc0F6c3RUalVzN1V2U1dIajhQNnZkWFY2WFNjQktQNDU3Q28tcV9kdUktelItWF9VTVpCOFNLTDJMVWtRYXVwSkV5UkEyQ2xn?oc=5" target="_blank" rel="noopener">전국 시니어 AI 골든벨</a> 본선을 열었고, 수원특례시는 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5ZQV9WSEF3cjVkeS1KUnFhSnpabmFiMVhzMXN3b1BJR3BETmtNcW5iWXlCVzhZdGN4TnpnNFNnUlVZR2E5bVM0bllyN2pjcENqdS1pZnQxUnlVWjRLb0pmdklEQmlzcWvSAWdBVV95cUxOWUFfVkhBd3I1ZHktSlJxYUp6Wm5hYjFYczFzd29QSUdwRE5rTXFuYll5Qlc4WXRjeE56ZzRTZ1JVWUdhOW1TNG5ZcjdqY3BDanUtaWZ0MVJ5VVo0S29KZnZJREJpc3Fr?oc=5" target="_blank" rel="noopener">AI 시민강사를 길러 지역 교육 생태계</a>를 만들겠다고 밝혔습니다. <a href="https://news.google.com/rss/articles/CBMibkFVX3lxTFBWUVBlUWdpUnBraE9UeGVkSWo0R2ZyQ2drSmlZVTlSSDhLZzdzWHl6Rldqd1BZS0dmb2k5RjJqWTcxbkpKZm9UdzNuakJqVGVyNk1TS2Q5UEYxaWxNcUxuSVZwOGVCN0VaSFMzaVNR0gFyQVVfeXFMTlFCSnQzeHc4a25vUjNkaC16Q1JYd18xUW1KQWVORmRWRzY2ZEtxSDRmdmlMZXBFZ3V0M3VqVVhTSkxQU3NmRGJZZ3A2b3JkaGxGVm9oV09kMjhRSC1rWjFCVzE3OTdiaVY2SDVNZVBzOG1R?oc=5" target="_blank" rel="noopener">장애인이 AI 리터러시를 더 먼저 배워야 한다</a>는 주장도 실렸습니다.<br/><br/>해외에서는 미국 Boys &amp; Girls Clubs가 <a href="https://news.google.com/rss/articles/CBMi_wFBVV95cUxNSmRLMWg4dGo3eWdCNU96TVBxcDZ0VXEtci01LXhkZkYzN09tVWo1XzJseExkd1hGZFBkcmVkUnRoenZGSllxY1FoLUo2TUs0dG5RN3ZVNWpZd2lkRUVJNUJiUDF5MlVVWXAyUWNKRHp2RjMzRHJBT0tXOVZlMzJ3eFNFYy1zOEJTM0xTVmNOQ0oxZS1GZlR2Q1p6eno0c2xVcFVNQzFqa2k0R2daOGZxSHY3TnNRdmZfVXl4UFdJS19kMGlDNDRtSXN1X2JHMWZSRnBQaHVMOTRpRGh3bTBBdXh4UnZ5RFpTSk1Jc2dhZTV6bGMyQ2wwZExrTnpHVUE?oc=5" target="_blank" rel="noopener">직원·학부모·청소년을 함께 묶은 AI 리터러시 프로그램</a>을 추진하고, 영국 정부는 <a href="https://news.google.com/rss/articles/CBMi2gFBVV95cUxNbG1EMTJkeThCUGdxb2VFOXFNRHZsTUNVbk8waVl0VGlhWGJycE53NnBLdjR0X3VCeDVmbHFGVE41WV9kUm1uT3Vub1FXcnQ1QzBBdkdrTW5wUjlkc2Q3bW5TblJ5MDc1aW52dGxpT2h2NHktWW9LNkk5ME41YkFYRTUycjdHNzhIWGU1V3JXeXZUcDhVT0szLVh4OERRbXRhNFg5VUhtTndxT2FRdExMOUk2QkRRc3dHR3V1ZjloWkh3MDZOMGtNMmxHVDFGdGpjUGNFek0yNlg4Zw?oc=5" target="_blank" rel="noopener">취약계층 아동에게 AI 튜터를 제공</a>하겠다고 발표했습니다. 아이오와의 학생들은 <a href="https://news.google.com/rss/articles/CBMiygFBVV95cUxOQ3RVVXROTWFXd2UtYXJvdDd1dENaWElhUjVKdktIOUR1ODBTNzJXYkQxSzhHRTQzODVsdUpZTVFJbGZRZ0k2emRRRzM4anlyVjlESGJvVkJyLWNwUVpING1zQ3JLTDNNRjJXcExrNUVnaEhZc3hLbU9LVFVZV2RGNXdkRlNlN2tvR2VqbHNYenR2eEt4TmJRWk9hZWxSTmZNWTNvS2t1UHJ6Q2FPeTkxRm8xQ001ekVXRHhOWVRManpuMnZ2ejAxTkFR?oc=5" target="_blank" rel="noopener">"우리 의견도 들어 달라"</a>고 말했습니다. 문화체육관광부는 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE5PM1JCUTNsekxuZ0VTdTdDXzVwT0gwN3BVeVV6a0FiN1g1R2loYm1XOUN2N29KTmZmUXlvMHBfbHg5WW1HYWUwZHcwd0hOMVdFTmpYRXpscEZIdlU0Z21vV1dMeFlfRmxjeXRIWEptYnA?oc=5" target="_blank" rel="noopener">'2026 미디어 리터러시 주간'</a>을 열고, Canva와 Common Sense Media는 <a href="https://news.google.com/rss/articles/CBMizAFBVV95cUxPdjQzbnJOQlYzVTJKU0FqalYwTjZCeS1JbndEcmNXMlZ5LVVrR05OYmFiQ2JucWlYeFN1bUwxaEJrNVVlSEZ0QlhIRkg3eUNzc3UtMEUxdWwwSXcwTTNodFVyb3lJTGh3VDJFU0IxTEMwbmh2Zy05aG1raWNBeHFnN3A2OW1RN0N4LWpaQ2lzUmY4cnRyLVoydC1yRnNBYV9peE9aWEZkcFRRSlo1dGlRR1pQUVoyRmZBS3ZtTXpQU0VBMG43RTUzSndtbTk?oc=5" target="_blank" rel="noopener">AI·디지털 리터러시 무료 자료 60종</a>을 공개했습니다. 배우는 사람이 넓어지는 만큼, 그들의 목소리를 듣는 자리도 함께 넓어져야 합니다.</li>
      </ul>

      <p>한 가지 더, <strong>안전</strong>에 관한 기사도 있었습니다. <a href="https://news.google.com/rss/articles/CBMiaEFVX3lxTE9HOGQ2VVlsemNiTlZtcnZENEVhWl9Ib09zMGYyd2dmODl4TnVaakRYYUV3YmlFZ0Joc3E5eFRmY0dwRlUyazRnWkNDNkdRQWR1N1VCZGxMZnNkZUo5WVlHOWlFSHdwV25y?oc=5" target="_blank" rel="noopener">학교 구글 계정 11만 개가 유출</a>되면서 AI 교육 확대에 앞서 보안부터 점검해야 한다는 지적이 나왔고, 서울시의회에서는 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE9qdzV3aFQ1Z05pVTFCdXJxNGlfbG1xMXlsRm1QMHRYcktfUm41d2FnMmhVUEszVTFhWWlDQW1SNU9DWXd6dlFIdm9kRFlPNjVwWkctbks5NkRzLXpKcjhKamo4SVlVRVdrV3JaclJwb1U?oc=5" target="_blank" rel="noopener">학생·교원 개인정보 보호를 위한 예방 중심 조례</a>가 발의됐습니다.</p>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 67건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">13</text>
<text class="lb" x="140" y="59" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="45" width="396.9" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="554.9" y="59">12</text>
<text class="lb" x="140" y="89" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="75" width="297.7" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="455.7" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="105" width="297.7" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="455.7" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="135" width="264.6" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="422.6" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="165" width="231.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="389.5" y="179">7</text>
<text class="lb" x="140" y="209" text-anchor="end">격차·형평</text>
<rect x="150" y="195" width="198.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="356.5" y="209">6</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="99.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="257.2" y="239">3</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>교사·리더의 역할</strong>로 13건이었습니다. 지난주 12건에서 한 건 늘어 첫째가 되었습니다. <strong>정책·가이드라인</strong>은 지난주 16건에서 12건으로 줄어 둘째였습니다. <strong>기업·직장 AI교육</strong>은 4건에서 9건으로 늘었고, <strong>사고력·정서·의존 경고</strong>도 9건이었습니다. 리터러시 제도화 8건, 현장·체험·진로 7건, 격차·형평 6건, 안전·개인정보 3건이 뒤를 이었습니다. 규칙보다 그 규칙을 짊어진 사람이, 그리고 AI가 정말 배움을 돕는지가 더 자주 다뤄진 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>잠시 멈춰 서야 곁에 있는 사람이 보입니다.</strong></p>
      <p>'AI 멈춤학교'라는 말을 한번 더 생각해봅니다. 기술을 거부하자는 말로 읽지 않았습니다. 무엇을 위해 쓰는지, 누가 책임지는지 먼저 묻자는 말로 읽었습니다. 효과를 재기 어렵다는 미국 학교들의 이야기, 45억 원의 구독료를 두고 오간 질문도 같은 자리에서 나온 것이라고 생각합니다. 서울 중고생 열 명 중 여섯 가까이가 생각하는 힘이 줄었다고 느낀다는 조사는 더 무겁게 읽혔습니다.</p>
      <p>그 사이 짐은 교사에게 몰리고 있습니다. 정책을 아는 교사는 17%인데, 연수 예산은 줄고, 수능 감독관은 맨눈으로 AI 안경을 가려내야 합니다. 교사를 탓할 일이 아닙니다. 기준을 세우는 일과 사람을 세우는 일이 함께 가야 합니다.</p>
      <p>반가운 소식은 배움의 자리가 학교 밖으로 넓어지고 있다는 것입니다. 학부모, 시니어, 장애인, 동네 문고까지 이번 주 기사에 올랐습니다. 티움이 용인 기흥의 북카페에서 연 <a href="news.html#news-aischool-1-review">AI 수다방</a>도 그런 자리였습니다. 화면을 열기 전에 먼저 둘러앉아 묻는 시간이었습니다. 빨리 가는 것보다 함께 가는 것이 오래 간다고 믿습니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE1pOVd0cTBSRGN4ajg3NExKUmh6bG9VcnVxV2NOc1ktNjZtWEZhZ3ZtSnZzcU9ibFpWZ0Y1Z3dIckc5TGcxdFBJOTk3emtkNUU3T1lTTHItczZhbzhIdG1EMUM4M1FzRXdSN3U1TnRfblrSAXBBVV95cUxNaTlXdHEwUkRjeGo4NzRMSlJoemxvVXJ1cVdjTnNZLTY2bVhGYWd2bUp2c3FPYmxaVmdGNWd3SHJHOUxnMXRQSTk5N3prZDVFN09ZU0xyLXM2YW84SHRtRDFDODNRc0V3Ujd1NU50X25a?oc=5" target="_blank" rel="noopener">"'AI 선도 학교' 맞선 'AI 멈춤 학교' 제안"</a> <span style="color:#718096;font-size:.86em;">· 교육언론[창] · 10/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxNOWJJbVpnLUE0ZGdWcnVMOWFaM2VPbVJ0YjVfUkFrZGV4MWVIamo1V0FfX2tQUFNYbllYWk5mczhYTUUzWnY3cVlfMEpibm55Q1pQb05xUElNbWhSaWtGLTRSRWp4aFZGTHoxXzFxMUdUTWVkUE9XU0pqNUJIcG9PRzZ3?oc=5" target="_blank" rel="noopener">AI 학교 학생들, 기대만큼 빠르게 배우지 못해</a> <span style="color:#718096;font-size:.86em;">· The New York Times · 10/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMid0FVX3lxTFA5Y3hQNFdmN1NpMzVrZkhZVXRYMkRMR3VRMnZ3NGdqZ0ZiNGN3d19xeVoxeHFTQ1VtMVd4QUJiYVVEeVRVdW9sa2VQWU9rWWhwekNXU1R0X3ZxRkRTOXBzalFRb0NlUGE0TG1HNzdpcEVLZ01rd1Zj?oc=5" target="_blank" rel="noopener">서울 중고생 57% "AI로 생각 능력 줄어든 것 같아"</a> <span style="color:#718096;font-size:.86em;">· OhmyNews · 10/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZEFVX3lxTFA5RGR5OWpFY05nbXc2d0NTV1lPZFhpT0cxUkJwaU5DaEp5ckp1VE1NNGcyakVZV1JCelJJY01pWDZmT3lRRTRxWFlQb1RuckhJd2dHN2hQdmVpNFlCZ3c3NnZNX1U?oc=5" target="_blank" rel="noopener">대구교육청, AI교과서 구독료에 45억..."교육효과 의문" 국감 공방</a> <span style="color:#718096;font-size:.86em;">· 평화뉴스 · 10/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMickFVX3lxTE9Qc09UNlg2ajI4ZXA1TllsZ1BzbDl0SF9rUmgyNlVUZTFVRXJwU204NWpST3JlTEppNmJ4NE9hRnFTSVd5R2NSajRVaGNwNHc5aThDb2RSdWpmYUpfYnBpUDItNUhnUUNLanlha2R2V2dLdw?oc=5" target="_blank" rel="noopener">“AI 기술보다 학생 배움이 먼저”…서울시의회, 학교 AI 교육 기준 마련 착수</a> <span style="color:#718096;font-size:.86em;">· 인더스트리뉴스 · 10/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxOakI4cVVoWmJFeTd6NnF5dzhuR09BTy05RmYtem9TczBiZG9ac3hvdlZHWm1zQmNjU2NQWmcwRTc4Y2NJbGp0a0dDT0Fva0hUVmdOaWJUdmtVMURDclMtbDdveEktTlRZbUpGMXU2TGx0RlVJMXFENW5COEtoQTZOZEJTZENsY0t2bnRITUdwT1gxRjRuWTcyVA?oc=5" target="_blank" rel="noopener">뉴욕 라과디아 고등학교 학생들, AI 도입 반대 수업거부 시위</a> <span style="color:#718096;font-size:.86em;">· GovTech · 10/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE9iLTA1NFZKdXBPNng3NjAzSWo0N3pxODZxT09rMFF5QUpFY0hBVHVrMDkyLUdkaVk4UXZVWl9OYXFtdUQ5ZnNydzhPT0dTdHVxb3k3YXYwLXE0Z9IBX0FVX3lxTE4wcjdITWpnMnZPRmo3RU8zZVpGdkc4WVJaVEI4S1ZiUDRobFJyR1UyUG1yQmVlYmJjeDBaR25QZnFTVzA5NU5ZdnhhRlR4RTEtel9acUFUZkZfSG1Sb09z?oc=5" target="_blank" rel="noopener">AI 교실 일상 됐는데…관련 정책 아는 교사는 17%뿐</a> <span style="color:#718096;font-size:.86em;">· 경향신문 · 10/19</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiUEFVX3lxTFBuYTJFdEdqcGYxVUVLVGFXS0lnRnZEVjlWTUJKbnRmYzh4M3dBd3JGY0hJd0QxaXlrTlRaLWhrVS1sVUNrS0FYMDQxYUZIbjh6?oc=5" target="_blank" rel="noopener">교사 ‘AI 교육 역량’ 강화한다더니… 예산은 2년새 2719억→982억 ‘뚝’</a> <span style="color:#718096;font-size:.86em;">· 문화일보 · 10/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi4wFBVV95cUxPU0FLWUtyQ2VRbjZjZXgzdEJNZVhlOTJFZDZUd1cxa2l0azIwX2dfZDNoMjVtWTQyMHBwdDUyWG0xLThXZGJwdUluUklScEhNdGlrcHBOb1hJai1JdjJ5RV9rT1B3TktuZmJ5MGt3VXRST1hLY1VrOFZQY0E0dWFjWXFzYUt5bUllN0tmQWJRTk8ycEFrSzBxdkJrMVFWeXNOWHZHRk1nWnlHOVdNZGxETjloVnBwMU9Ma3pfMEtuTVJrbHlrUjlpVDQ0SHM5RzlnemFWa1IyUV9JMW03eTVSUkY2cw?oc=5" target="_blank" rel="noopener">'수능 D-30'인데 감독관이 AI안경 판단?…교원단체 "과도한 부담 전가"</a> <span style="color:#718096;font-size:.86em;">· 데일리안 · 10/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE1ZRDVsbkhNX0RJQmpNME5fRnFGV3A2QVdhYXNDQ240Wjl5YXphdkV1ZldjeU0wd3V3UzlCTzZBUW1mUnpLcjMxZ1Y0Wm1LLTdxMHctc0MxdEsydFlBdl9fb1hRcmlvLVVBa3ZtRVFPc9IBb0FVX3lxTE1ZRDVsbkhNX0RJQmpNME5fRnFGV3A2QVdhYXNDQ240Wjl5YXphdkV1ZldjeU0wd3V3UzlCTzZBUW1mUnpLcjMxZ1Y0Wm1LLTdxMHctc0MxdEsydFlBdl9fb1hRcmlvLVVBa3ZtRVFPcw?oc=5" target="_blank" rel="noopener">AI 안경과 숨바꼭질하는 시험장… 커지는 수능 감독관 부담</a> <span style="color:#718096;font-size:.86em;">· 시사위크 · 10/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiekFVX3lxTE5RUjRWQ2lITkZ5QkVJdm9kZVczZTczOVBHTWlvekNiMEF1a0ZRSWpNendic3ZaQTlYSm9aUE1hd3dLdmtEeHdiRW5QTURZZnhDNlZQbEptcDRoRXBvNExpeHlVUFhxMmN0NU5JUzBkeVRVc3FKWFl3SWhn?oc=5" target="_blank" rel="noopener">[세류3동] 새마을문고, 시니어 맞춤형 AI 교육으로 ‘디지털 자신감’ 높이다</a> <span style="color:#718096;font-size:.86em;">· 수원시 인터넷신문 · 10/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5ZQV9WSEF3cjVkeS1KUnFhSnpabmFiMVhzMXN3b1BJR3BETmtNcW5iWXlCVzhZdGN4TnpnNFNnUlVZR2E5bVM0bllyN2pjcENqdS1pZnQxUnlVWjRLb0pmdklEQmlzcWvSAWdBVV95cUxOWUFfVkhBd3I1ZHktSlJxYUp6Wm5hYjFYczFzd29QSUdwRE5rTXFuYll5Qlc4WXRjeE56ZzRTZ1JVWUdhOW1TNG5ZcjdqY3BDanUtaWZ0MVJ5VVo0S29KZnZJREJpc3Fr?oc=5" target="_blank" rel="noopener">수원특례시, 인공지능(AI) 시민강사 양성해 지속가능한 AI 교육 생태계 조성한다</a> <span style="color:#718096;font-size:.86em;">· 경기연합뉴스 · 10/22</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi_wFBVV95cUxNSmRLMWg4dGo3eWdCNU96TVBxcDZ0VXEtci01LXhkZkYzN09tVWo1XzJseExkd1hGZFBkcmVkUnRoenZGSllxY1FoLUo2TUs0dG5RN3ZVNWpZd2lkRUVJNUJiUDF5MlVVWXAyUWNKRHp2RjMzRHJBT0tXOVZlMzJ3eFNFYy1zOEJTM0xTVmNOQ0oxZS1GZlR2Q1p6eno0c2xVcFVNQzFqa2k0R2daOGZxSHY3TnNRdmZfVXl4UFdJS19kMGlDNDRtSXN1X2JHMWZSRnBQaHVMOTRpRGh3bTBBdXh4UnZ5RFpTSk1Jc2dhZTV6bGMyQ2wwZExrTnpHVUE?oc=5" target="_blank" rel="noopener">미국 Boys &amp; Girls Clubs, OpenAI와 손잡고 직원·학부모·청소년 AI 리터러시 강화</a> <span style="color:#718096;font-size:.86em;">· The Des Moines Register · 10/20</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiygFBVV95cUxOQ3RVVXROTWFXd2UtYXJvdDd1dENaWElhUjVKdktIOUR1ODBTNzJXYkQxSzhHRTQzODVsdUpZTVFJbGZRZ0k2emRRRzM4anlyVjlESGJvVkJyLWNwUVpING1zQ3JLTDNNRjJXcExrNUVnaEhZc3hLbU9LVFVZV2RGNXdkRlNlN2tvR2VqbHNYenR2eEt4TmJRWk9hZWxSTmZNWTNvS2t1UHJ6Q2FPeTkxRm8xQ001ekVXRHhOWVRManpuMnZ2ejAxTkFR?oc=5" target="_blank" rel="noopener">아이오와 학교, AI 확대되는 가운데 학생들은 "우리 의견도 들어달라"</a> <span style="color:#718096;font-size:.86em;">· The Des Moines Register · 10/20</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-42',
    issue:   5,
    period:  '2026-10-12/2026-10-16',
    label:   '2026년 10월 12일 – 16일',
    title:   '제5호 — 발표된 예산과 아이 곁의 한 사람',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 국정감사에서 AI교육 예산과 실제 이용 사이의 거리가 드러났고, 교사를 AI 교실의 운전석에 앉히자는 목소리와 금지·허용 사이에서 아이들의 자리를 묻는 목소리가 함께 커졌습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 10월 12일 – 16일 · 티움 위클리 제5호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요.</p>
      <p>티움 사무국장 최주안입니다. 10월 셋째 주였습니다. 국내에서는 국정감사가 이어지며 AI교육 예산과 사업이 실제로 누구에게 닿았는지를 묻는 기사가 잇따랐고, 해외에서는 학교에서 AI를 얼마나 허용할지를 두고 결정과 반발이 함께 나왔습니다. 한 주치 뉴스를 모아 다시 읽어 보았습니다.</p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-42.jpg" alt="일러스트 — 교실 책상에서 선생님이 두 아이 곁에 앉아 태블릿을 함께 보고, 창밖 먼 곳에는 큰 건물과 쌓인 상자들이 작게 보이는 모습" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">큰 계획은 창밖 멀리에서 정해집니다. 배움은 아이 곁에 앉은 한 사람을 거쳐 닿습니다.</p>
      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 36건, 해외 34건입니다.</p>
<svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">10/12(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">10/13(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">10/14(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">10/15(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">10/16(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내는 지자체·교육청 단위로 AI교육 정책과 포럼이 쏟아지지만 "발표"와 "실제 활용" 사이 간극이 드러나고, 해외는 학교 현장에서 AI를 "얼마나 허용할지"를 둘러싼 규제 논쟁이 본격화되고 있다 — 티움은 이 간극을 메우는 '실행형 AI교육'으로 포지셔닝할 시점이다.</li>
        <li><strong>화</strong> — 정부·대학이 AI 교육 예산과 조직을 빠르게 늘리고 있지만, 실제 이용률과 교실 현장의 신뢰·안전 문제는 여전히 해결되지 않은 숙제로 남아있다.</li>
        <li><strong>수</strong> — 국내는 지자체·대학·기업이 앞다퉈 AI교육 사업을 확장하는 반면, 해외 선진국은 금지·정책 공백·과의존 우려 등 '신중론'이 동시에 부상하며 "얼마나 가르치느냐"보다 "어떻게, 누가 책임지고 가르치느냐"가 핵심 쟁점으로 떠오르고 있다.</li>
        <li><strong>목</strong> — 국내는 기업·대학 현장에서 AI교육 수요가 폭발하며 교육부가 뒤늦게 규율을 손보는 모습이고, 해외는 정부가 거액을 투입해 AI 리터러시를 밀어붙이는 동시에 "속도보다 안전"이라는 견제 목소리가 커지고 있다—결국 관건은 '빠른 확산'이 아니라 '신뢰할 수 있는 설계'다.</li>
        <li><strong>금</strong> — 국내는 AI교육 예산·조달의 투명성과 수능 부정행위 같은 '관리 리스크'가 쟁점이 된 반면, 해외는 AI가 학습의 본질(동기·격차·평가)을 재정의하도록 압박하는 단계로 넘어가고 있다—티움은 이 둘을 잇는 '신뢰할 수 있는 AI 리터러시 교육자'로서의 포지셔닝이 더 중요해졌다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>예산과 조례는 늘었지만, 닿은 곳은 좁았습니다</strong> — 국정감사가 이어진 이번 주, 숫자 몇 개가 나란히 기사에 올랐습니다. 정부가 취약계층 학생 12만 명에게 AI 학습을 지원하겠다고 발표했지만 <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE5naGdkeTA3ZWU3LXdfYU05emxzNUhha3YtbG1MUEJUTXRlYWVEZG15RlIwcHlzTzNjTmExZGU2elJTQi1QZkpRQVVYTGtvZFY4R01TSG9xMkFiMFZDa2Zj?oc=5" target="_blank" rel="noopener">두 달 뒤 실제 접속한 학생은 8,324명</a>이었고, 전북 저소득층 학교 10곳 중 6곳은 아예 신청하지 않았습니다. 국감장에서도 <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBPS3QxNGFxaXFGSktNSUF2NnppcENUbXg3enFLb0Rub0Y5bDJsQzB3bzNFRWZBUUJZZkswQTcwejRVM0pycjQzTVQtNEFDVjMzVmpPT3A1dWFaUlU?oc=5" target="_blank" rel="noopener">접속자가 저조하다는 지적</a>이 나왔습니다. <a href="https://news.google.com/rss/articles/CBMiYkFVX3lxTE5GdWJ4ZjJ2R0lOZWNmd0JKNkk2V2JkOE1CZVEyUnc4NDZkRDRybURKT240eGt2dVkxZlFtWWFWVkF5QkIzZUJCSVJ6d1N1SjdEbXNWbGtqM19VMnFMZTJFQWFR?oc=5" target="_blank" rel="noopener">5개 부처의 AI·디지털 교육 예산은 2,534억 원</a>에 이르지만 통합 성과관리는 미흡하다는 평가를 받았고, <a href="https://news.google.com/rss/articles/CBMic0FVX3lxTE51M1l5WEJ6NUpyVUozYWZzZ01CTHZaZ3hZRzNmXzgxb01JU0NTZms3ajBOczFjODloQkctZ2RRZHo2UDFwazlJVU14MmJtUW5sbU1uNjctejBvcXFwRndoZElGV3pKV1RMTDNaMUJ1cFItYlXSAXNBVV95cUxOdTNZeVhCejVKclVKM2Fmc2dNQkx2Wmd4WUczZl84MW9NSVNDU2ZrN2owTnMxYzg5aEJHLWdkUWR6NlAxcGs5SVVNeDJibVFubG1NbjY3LXowb3FxcEZ3aGRJRld6SldUTEwzWjFCdXBSLWJV?oc=5" target="_blank" rel="noopener">385억 원 규모 AI교육사업이 특정 기업에 맞춰 설계됐다는 의혹</a>도 제기됐습니다.<br/><br/>그 사이에도 발표는 이어졌습니다. 교육부는 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE55dlpPa3R2SG9VdkRVSnRyRGpOZ3dLMTlEN1Y5cTZMdkhLMzJ5LWxydm0yTnZEWFlYdnk1TUdzU2p0dmlpUHpVR1N0V0ZiQQ?oc=5" target="_blank" rel="noopener">반도체·피지컬AI 특성화 대학에 5년간 6,000억 원</a>을 지원하기로 했고, 경상북도의회 교육위원회는 <a href="https://news.google.com/rss/articles/CBMid0FVX3lxTFB5ODk4Sk5oQU5mMEdjaG13TmFYb1I3MkItUUktSkd1QTU3bC0xLU9oWk1qejlJWXRKdGozeGlqbGNyMUVfZFFtWko3MW1UX3B6dHY5UkxBbWJlcno3Q2lPS3p6T0xyUXFsSFJ3MW5BZGY4VVNsZTRR0gF3QVVfeXFMUHk4OThKTmhBTmYwR2NobXdOYVhvUjcyQi1RSS1KR3VBNTdsLTEtT2haTWp6OUlZdEp0ajN4aWpsY3IxRV9kUW1aSjcxbVRfcHp0djlSTEFtYmVyejdDaU9LenpPTHJRcWxIUncxbkFkZjhVU2xlNFE?oc=5" target="_blank" rel="noopener">AI 교육지원 조례 개정안</a>을 통과시켰습니다. 서울시의회에서는 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE9ZYlkxVERoT2RIbVpXOU5YM0VBSVRTWks1b2FwelRneHYtblVXaUs3NU5DNzkwMzNvYldhSXctWE8yZzJDRkhreERqQ3RMeGo4dFR0N3JBS3hBTnBhYXZuYmtlZDZsREt6SnRhTDhTRng?oc=5" target="_blank" rel="noopener">AI 취약계층 지원 조례 2건</a>이 발의됐습니다. 미국에서는 뉴욕주 <a href="https://news.google.com/rss/articles/CBMivAFBVV95cUxNaFZPYXpyZ1FjTzh4N1lMSVI4VEVPV1pjelN1WlRxSHlTdDNlb1RocjRMTWhMM2VxbnlJS1lBcWN1WThMY29mdjBrUVVtenJRc3RVV0JyS29sVGNqdTJjOG42R2lOdWRfUnZjODJla2gwNUpkVG9nN2oxNnZTSUxDdVkxVWwwMEItWEY1TVVGRnhaMUtmaDBUTjlCcFA5eUFWbi1oX29MQktFUVRlcEJEQ0tMT3RBcWQ4Y2lXUw?oc=5" target="_blank" rel="noopener">대다수 학교구에 아직 AI 정책이 없다</a>는 조사가 나왔습니다. 돈과 규칙은 위에서 빠르게 정해지고 있습니다. 그것이 한 사람에게 닿기까지는 또 다른 길이 필요해 보입니다.<br/><br/></li>
        <li><strong>교사를 운전석에 앉히자는 말이 많아졌습니다</strong> — 한 국제 연구는 <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQdzB4Y1ZweWlGS1FKYkl6ZUtSTnNRZVBES0dCNU82bGhtNTBiaFFtcFB2aTlsSkcyTnpmQmtPcWI4UTlSRkJJa0Q5dDllVmJGRlFzZ2Z5VnhBbDhiSWxLUEFiRkdSZFNUWHJwbmNMWElkVEVjZWZJaWxCNDFTU3BvSEFuY2pfdGpwdWh5LVJUcVRKaU5WZi1TeUNxTFJ3T3FS?oc=5" target="_blank" rel="noopener">교실 속 AI는 교사가 주도권을 쥘 때 가장 효과적</a>이라고 결론지었습니다. 일본은 AI의 학교 통합 5대 과제를 내놓으며 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE9EenFRYlBiSnNLeEtrXzlTaVJHRHVCbEdQTDNZbmE3WU1LTjU2VEwwanN2NGx5NUo3ZFJHc0E3bE15bEJ0MHpfV3NxRWNYWnNXaUhZUVBDOW9fWlI5eld1S3NDQUtTWE5aWmp5ZdIBbEFVX3lxTE9EenFRYlBiSnNLeEtrXzlTaVJHRHVCbEdQTDNZbmE3WU1LTjU2VEwwanN2NGx5NUo3ZFJHc0E3bE15bEJ0MHpfV3NxRWNYWnNXaUhZUVBDOW9fWlI5eld1S3NDQUtTWE5aWmp5ZQ?oc=5" target="_blank" rel="noopener">'AI는 교사를 대체하지 않고 지원한다'</a>는 원칙을 앞에 두었습니다. 국내 한 시론은 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTFB2VDJxWm5KM1ZWV05aMmZwTFdPM29yY1Z2MU1FdzBDc2JNSGZuUUpaSFRtMTExaWx6RXczcExnOFU4SWs4QjY1V1Z3NHZKcTNTMG5FR29ZWlYwXzk2c0JDclQxNzZQTnpTZmpXVQ?oc=5" target="_blank" rel="noopener">AI 교육과정을 교사가 직접 설계할 수 있어야 한다</a>고 썼고, 숙명여대 교육대학원 출신 <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTFBzX1pnVEhOQXZ0RzZsdjFDYWtSaENSVEJNQzJzM0h2eEx3S3ZhUXlrZ3B2VHE4T084YVJZV2lsLVotbUVyMm5oVEhmZWJ6YnBXSnhwaE1B?oc=5" target="_blank" rel="noopener">현직 교사 8명은 AI 수업 실용서를 함께 펴냈습니다</a>.<br/><br/>다만 열정만으로는 부족하다는 목소리도 함께 나왔습니다. 한 칼럼은 <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFA1UFJwb3ZQbGlsNEFxODJKSWZjd3VfRnkxbFNpMzJ6T0VQaUp3MEVxQ1RvUEFvakY1WjVjQnd6d0RUR1NlX3JFdXY1bmdvdjM0YWc0ajhLNk5zWW_SAWBBVV95cUxNUHo3U1VOdVJmZkQ5dExVMFBsMjJZcEpKS1laLVRLOVJNZi1NQzUteVNIZjhSWU1FLU5DRk95X2E3a1lkWGRUVi1HbERmbHRSVUgxbXN3V2lxQkM0R1kzVWE?oc=5" target="_blank" rel="noopener">AI 교육이 교사 개인의 열정에만 기대고 있다</a>며 제도적 지원을 요청했습니다. 미국 비영리 Digital Promise는 <a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxPZzE0Y2dMYWtiMmx6TEQxVjBpbUpvVVJ5YklNUElFNHhzTS1ZbHJKcER3N3p4bFUwWTFDbGVHM2ZCd2hpbkRITEc1eW1sMXpPenNaMUtWa0JReWM4bndOZGtIbXJBbU5jb1o0YW9rTzFxMkFVdmowSUN4WkQ3LTNqWWxRU1JhcENJNlFHbk8tQ2VPdHFjNGxucHFRZElmZnl0MzZNdC1YN2EwUGs1Tjcwb2NIRmxsbFFKdjlnU0xR?oc=5" target="_blank" rel="noopener">교사가 AI 도구를 주도적으로 통제하도록 돕는 보조금</a>을 내걸었고, 필라델피아 학교들은 <a href="https://news.google.com/rss/articles/CBMiiwJBVV95cUxOaXhnS2plbUhXd1IyTnFqX1NScDh6MVg3TWktMWFuejIwNkRnckJCMV9zb2ZSZzRjWjYwUTAxZ2kyUHdSeGhadzVXXzBDU2p6NHhoODRuZFJpNEI0QmlmR3Z2TUxzM1QtNHg5VUYtbHZ4ck1KdHZiWkhYMmhQM1JQRjIxSnNZSzRjczEwUWtQQm0tRTIwbEV6eWFsNjk1cU03YXlNZW41Mm94cWFORlVsQ0FsSHRaQ1ZVMFIyS2FKNnpHbGtIRjJGY1REbmYtMDZiNkY2Q3FyVE5vUkNSUG1vdVJrR1ZlWGNURU9VeEV0UEFjNk5UbE5WOVBOTHdLQzN6M1gwU3JfVkd2S3c?oc=5" target="_blank" rel="noopener">펜실베이니아대와 함께 교사 연수</a>를 시작했습니다. 캐나다 교사연맹은 국가 AI 리터러시 이니셔티브가 <a href="https://news.google.com/rss/articles/CBMihwJBVV95cUxQbFFvemZST1R5Ui1uUGp0ajAwSGxpUXpnYklTbE0zTnRjbTRnSk9VN0NaOEpnVi1FZFlaM3hpSDVTUjNZMjhaQ3M5bms0emY0cktNd01vQmJ2OTZVdndxd2lXUWd0TGxYQkxJMEZvZW13UDlxQ2ZMM05RLXd0SkJ3X0RCNGZCUE0yYXlQWWFrV2lSUy1SLTk5SXFrRWhUU3pzYjg2TUo4RFdzTXVELVItcGpCMXU5d3BEalpGcUNfRVNEWlN1a2lYZE4zczBCMWhqbi04eEdnbEhoTXVpQ1VhM0ZGOFR6T2VGbzVIajFxTFlidmhyckdqeVEycW8wem15SGtxTnlTRdIBhwJBVV95cUxQbFFvemZST1R5Ui1uUGp0ajAwSGxpUXpnYklTbE0zTnRjbTRnSk9VN0NaOEpnVi1FZFlaM3hpSDVTUjNZMjhaQ3M5bms0emY0cktNd01vQmJ2OTZVdndxd2lXUWd0TGxYQkxJMEZvZW13UDlxQ2ZMM05RLXd0SkJ3X0RCNGZCUE0yYXlQWWFrV2lSUy1SLTk5SXFrRWhUU3pzYjg2TUo4RFdzTXVELVItcGpCMXU5d3BEalpGcUNfRVNEWlN1a2lYZE4zczBCMWhqbi04eEdnbEhoTXVpQ1VhM0ZGOFR6T2VGbzVIajFxTFlidmhyckdqeVEycW8wem15SGtxTnlTRQ?oc=5" target="_blank" rel="noopener">안전보다 도입 속도를 앞세운다</a>고 우려했습니다. 기업 쪽도 다르지 않습니다. <a href="https://news.google.com/rss/articles/CBMiRkFVX3lxTFBDdXhNOEVlMV9KdXJKdEh2U0hMZHQtZ2JGS2MtLVFXdUtDaXhMRTcwRDZOMlZsOFhoQXV4eTNIdk5lYU1SRFE?oc=5" target="_blank" rel="noopener">AI 전환의 가장 큰 병목은 리더십</a>이라는 칼럼이 이번 주에 실렸습니다.<br/><br/></li>
        <li><strong>막을 것인가 열 것인가, 그 사이에 아이들이 있습니다</strong> — 뉴욕시 공립학교는 <a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxOV0xpTTdiS0NVRUw4V1lzTDZXUVN2MFNyZFMyb25VdmJLMENaZldnTjQ0Q2Q1a3NtQXFPeGlfd0o2cnRucUJxOWZQeEd0T1oyRldDSXZjaEtqOU9MVmp1SHpxckJfRzVqcU9kTzFYM2Z2SlVIQWZiV2p4VzBYZDhKVndlTlFrUTI2TnpMbVpWd2ZWaWY5bFRfTkp3dTN4NVJnWWc?oc=5" target="_blank" rel="noopener">올해 8학년까지 학생의 AI 사용을 금지</a>했고, 플로리다 교육 관계자들은 <a href="https://news.google.com/rss/articles/CBMixAFBVV95cUxOTGgwLUhkMFpqcmtLSzJvTzc1dzY3NmdnRG1KS1hoT013WWRPS2ZUNDN6aTNJTmVvWGFXQkFDcU9sX1FHQU5QckN1WkwzTlgxTVpLd0FvblRuUExEZmRkVnljeGk4eHdwWEpDeTdLNmhTS2cwQ2VJWHZtTHJnNFdSNU93NlJ2ZXZMRGZyUWt5NXJZcGdZNnFaR1pfd2k1MXFNRHpiREo5UUhVNENpM0R1Yjh4blFKUk5yRHZURWZFWHIwLWpB?oc=5" target="_blank" rel="noopener">"아이의 성장을 챗봇에 맡기지 않겠다"</a>고 밝혔습니다. 미국의 한 학부모 단체는 <a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxNM2tOVnhDY19VZU9jRURkWlVBcHN1VXZBNEtSb01NOW40elN6U1lXcm5CZVppaWttbUZScXBJNHY5bEJuS29GTVNqT3R6VlBBUC1tamhCOTlhSmIyWVFxSU94Rnkxa3ZLR2pxZXhmTDBGTTdINWV4Q1ZyOEFVNUJYZVd1NEdpZEs0c184dXBDWjY4Q19tRjRBcy0zTlA3T2p5Y1hCZmw0Y25VNU5yS1ljNTZBX1FydzVFYThrUkNR?oc=5" target="_blank" rel="noopener">1만 3천 개 학군의 AI 사용을 감시하겠다</a>고 나섰습니다. 국내에서는 수능에서 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE9VblFReGhWMnRzTUI3WnQyUVdqTDZuVVFFTVFUYVBVXzEwQkZuU0plRG5YVmNEQy1zQVpjbW9BLTNNeXhvZEdacllBcEtPTGdZT2RjLXpvX0hfWlFfNmo4ctIBYEFVX3lxTE9VblFReGhWMnRzTUI3WnQyUVdqTDZuVVFFTVFUYVBVXzEwQkZuU0plRG5YVmNEQy1zQVpjbW9BLTNNeXhvZEdacllBcEtPTGdZT2RjLXpvX0hfWlFfNmo4cg?oc=5" target="_blank" rel="noopener">AI 안경을 쓰기만 해도 시험이 무효</a>가 된다는 기준이 나왔습니다.<br/><br/>그런데 막는 쪽에도 그늘이 있습니다. 한 기사는 <a href="https://news.google.com/rss/articles/CBMingFBVV95cUxPeE9YSFc0WnZOa0ZYVXg0YUVOM010emxQdGNGY1FlQTViWUZrY1k0RENLemx2TDNiUWE3M2tVcXVJekx4MlVMVDlBM0lnZVpnX2tHVERjcTB4NFhvUkVHcVZDVXA3dm1zS25uMG1YSzBHd2lkT3VjYlJjSkk4a0ZPcWZvSmozQXozYTQ1VXBINWRVM0FnaG9hbzMxUWhmdw?oc=5" target="_blank" rel="noopener">AI 반발이 오히려 저소득층 학생을 뒤처지게 할 수 있다</a>고 짚었고, 다른 분석은 <a href="https://news.google.com/rss/articles/CBMihwFBVV95cUxOck9fTktxNWxzU1ZEeWNVWnJVbEVqZXZleFpHcUoycDJoay1obU5hZVBFWEY3MVl1VXhzWDU1NWVPY2Npd3F2cnRGWjU2c19SVEJkUGVqNURHWUdKaVpqRU5STmZoNnNoYTlfQ3NfbFhrNEpRUC1tWXBLTDExUmdQdUlYbVBkUms?oc=5" target="_blank" rel="noopener">학교 스크린 논쟁이 계층을 가르는 표지가 되었다</a>고 했습니다. <a href="https://news.google.com/rss/articles/CBMiqwFBVV95cUxPYmdVZUpkaHBmbk8zdHlMcWV0UUYtWHc5Mk40ZllPSW5WTzhoWTE4bUJOTk9VQjVvdHUwc1BvTGI5aHAwMElsdGFNWGFpLWE4R0hxcWpfSlhuSGp2QkdWTXBnbkR1WllvNGJFMVFDUC1FSV9sVG5XR0ZZdjVOVHR6VWZTLVhYeHN1TWd1V0I4UHlVZ2ozamJPNDZDV0c1dVpIUEdVSmtBeTBUZ1E?oc=5" target="_blank" rel="noopener">AI 리터러시가 새로운 대입 격차</a>가 되고 있다는 글도 있었습니다. 정작 아이들의 목소리는 드뭅니다. 브루킹스는 <a href="https://news.google.com/rss/articles/CBMikwFBVV95cUxQd3N6Y0NsM2dLWGRHdElKSE81OVZVc2Utald3bm1hUzZ4QWFOdXVBSXZNSGhVazh0NVVtcTVMekdWczlsUTQ4Z2xtYk9aVVpONUFCMGhzWGh1Tk43c0pyM2NFRUVxelZKM2pzcF9TTkx6MmlsbkNuRkJpY2JiVHdaY0NNY2IxSHA2UG9XWUxQN1o1Sk0?oc=5" target="_blank" rel="noopener">AI 정책 논의에서 아동·청소년의 목소리가 빠져 있다</a>고 지적했고, 초록우산은 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE54MzJ1cDZ1M0xpN05WZ3ZzVllub2kwR3RUTFkydDgwM0dIMkNiTlRtajU3YUdhMGE5M3dycFVNZW5qNnRvMnRTampmbkM3N2ZYNE4tejgyQnJOT1IwSTM0WNIBYEFVX3lxTE54MzJ1cDZ1M0xpN05WZ3ZzVllub2kwR3RUTFkydDgwM0dIMkNiTlRtajU3YUdhMGE5M3dycFVNZW5qNnRvMnRTampmbkM3N2ZYNE4tejgyQnJOT1IwSTM0WA?oc=5" target="_blank" rel="noopener">아동 최선의 이익을 앞세운 AI 헌장</a>을 선포했습니다.</li>
      </ul>

      <p>한 가지 더, <strong>배움의 이유</strong>를 다시 묻는 글들이 눈에 띄었습니다. 한 분석은 <a href="https://news.google.com/rss/articles/CBMiuwFBVV95cUxORUNOcERiTURYMEZucXZZc0tzT1RwazZodlJ0dVV3aXR6MkVidk9JeDBGYnNFZGtxeTg0cF8zQW5NMXZTU0M0blo3SDFqZzc2MGhfMktINXpNWEc4aWJFMVJQN21OcEtVY1U1Y2ZLdU1vWWhsekNoX0puR2p4VW43TVpWVFRNM0xoY3VQT21sTU45akh4dDNRQm1YV3dSNF92TFdfVkhKajdJbDZtSmJ4aVNhR3JLVWVta0E4?oc=5" target="_blank" rel="noopener">AI가 학교에 '배움이 왜 중요한가'를 다시 묻게 만든다</a>고 했고, 공주교대의 한 교수는 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE5aQW5GUV9TMnUwbzF3SlZNaWhmQUJ2eEI1OFFKSkhra0xEWjJtWHdaU3pob005bmpUbFRKeWhtX2NtUzFEbzBndjZSeEdNUQ?oc=5" target="_blank" rel="noopener">"AI 시대, 비효율이 인간의 경쟁력"</a>이라고 말했습니다. 숙고하고 시행착오를 겪는 시간이 오히려 사람의 몫이라는 이야기입니다.</p>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
<svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">16</text>
<text class="lb" x="140" y="59" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="45" width="322.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="480.5" y="59">12</text>
<text class="lb" x="140" y="89" text-anchor="end">격차·형평</text>
<rect x="150" y="75" width="241.9" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="399.9" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="105" width="241.9" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="399.9" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="135" width="215.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="373.0" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="165" width="161.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="319.2" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">안전·개인정보</text>
<rect x="150" y="195" width="161.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="319.2" y="209">6</text>
<text class="lb" x="140" y="239" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="225" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="239">4</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>정책·가이드라인</strong>으로 16건이었습니다. 지난주 22건보다는 줄었지만 여전히 첫째입니다. <strong>교사·리더의 역할</strong>은 지난주 9건에서 12건으로 늘어 둘째가 되었고, <strong>격차·형평</strong>과 <strong>사고력·정서·의존 경고</strong>가 9건씩으로 뒤를 이었습니다. <strong>안전·개인정보</strong>는 2건에서 6건으로 늘었고, <strong>기업·직장 AI교육</strong>은 9건에서 4건으로 줄었습니다. 규칙 자체보다, 그 규칙을 들고 교실에 설 사람을 묻는 기사가 늘어난 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>예산과 규칙은 위에서 정해지지만, 배움은 곁에 앉은 사람을 거쳐 닿습니다.</strong></p>
      <p>12만 명과 8,324명. 이번 주 가장 오래 들여다본 숫자입니다. 사업의 뜻이 틀렸다고 생각하지는 않습니다. 다만 접속 버튼 앞까지 함께 가 줄 사람이 부족했던 것은 아닌지 묻게 됩니다. 저소득층 학교 열 곳 중 여섯이 신청조차 하지 않았다는 대목에서는 더 그랬습니다.</p>
      <p>이번 주 기사들이 교사를 '운전석'에 두자고 말한 것도 같은 이유라고 읽었습니다. 도구와 예산이 있어도, 아이 옆에서 언제 쓰고 언제 멈출지 정해 주는 사람이 있어야 합니다. 티움이 용인 기흥의 북카페에서 두 차례 연 <a href="news.html#news-aischool-1-review">AI 수다방</a>도 크지 않은 자리였습니다. 그래도 화면 앞에 나란히 앉아 같이 묻는 일은 할 수 있었습니다. 큰 사업이 미처 닿지 못하는 곳에서 작은 단체가 할 수 있는 몫이 그런 것이라고 생각합니다.</p>
      <p>막을지 열지를 두고 어른들이 다투는 사이, 정작 아이들에게 묻는 사람은 적었습니다. 빠른 발표보다 느린 동행이 필요한 때입니다. 아이 곁에 앉는 어른이 한 사람 더 늘어나는 한 주가 되시기를 바랍니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE5naGdkeTA3ZWU3LXdfYU05emxzNUhha3YtbG1MUEJUTXRlYWVEZG15RlIwcHlzTzNjTmExZGU2elJTQi1QZkpRQVVYTGtvZFY4R01TSG9xMkFiMFZDa2Zj?oc=5" target="_blank" rel="noopener">[교육타파] ‘12만 명 AI 지원’ 발표 두 달 뒤 접속 학생 8,324명…전북 저소득층 학교 10곳 중 6곳은 신청 없었다</a> <span style="color:#718096;font-size:.86em;">· 전북미래교육신문 · 10/13</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYkFVX3lxTE5GdWJ4ZjJ2R0lOZWNmd0JKNkk2V2JkOE1CZVEyUnc4NDZkRDRybURKT240eGt2dVkxZlFtWWFWVkF5QkIzZUJCSVJ6d1N1SjdEbXNWbGtqM19VMnFMZTJFQWFR?oc=5" target="_blank" rel="noopener">5개 부처 AI·디지털 교육 예산 2534억원… 통합 성과관리 미흡</a> <span style="color:#718096;font-size:.86em;">· 디지털데일리 · 10/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMic0FVX3lxTE51M1l5WEJ6NUpyVUozYWZzZ01CTHZaZ3hZRzNmXzgxb01JU0NTZms3ajBOczFjODloQkctZ2RRZHo2UDFwazlJVU14MmJtUW5sbU1uNjctejBvcXFwRndoZElGV3pKV1RMTDNaMUJ1cFItYlXSAXNBVV95cUxOdTNZeVhCejVKclVKM2Fmc2dNQkx2Wmd4WUczZl84MW9NSVNDU2ZrN2owTnMxYzg5aEJHLWdkUWR6NlAxcGs5SVVNeDJibVFubG1NbjY3LXowb3FxcEZ3aGRJRld6SldUTEwzWjFCdXBSLWJV?oc=5" target="_blank" rel="noopener">385억 AI교육사업, 'KT'에 맞췄나 … 특혜 의혹 국감서 제기</a> <span style="color:#718096;font-size:.86em;">· 세이프타임즈 · 10/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE55dlpPa3R2SG9VdkRVSnRyRGpOZ3dLMTlEN1Y5cTZMdkhLMzJ5LWxydm0yTnZEWFlYdnk1TUdzU2p0dmlpUHpVR1N0V0ZiQQ?oc=5" target="_blank" rel="noopener">교육부, 반도체·피지컬AI 특성화 선도대학 지원…5년간 6000억</a> <span style="color:#718096;font-size:.86em;">· 전자신문 · 10/13</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQdzB4Y1ZweWlGS1FKYkl6ZUtSTnNRZVBES0dCNU82bGhtNTBiaFFtcFB2aTlsSkcyTnpmQmtPcWI4UTlSRkJJa0Q5dDllVmJGRlFzZ2Z5VnhBbDhiSWxLUEFiRkdSZFNUWHJwbmNMWElkVEVjZWZJaWxCNDFTU3BvSEFuY2pfdGpwdWh5LVJUcVRKaU5WZi1TeUNxTFJ3T3FS?oc=5" target="_blank" rel="noopener">"교실 속 AI, 교사가 운전석에 앉아야 한다" 글로벌 연구 결과</a> <span style="color:#718096;font-size:.86em;">· The Koala News · 10/12</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE9EenFRYlBiSnNLeEtrXzlTaVJHRHVCbEdQTDNZbmE3WU1LTjU2VEwwanN2NGx5NUo3ZFJHc0E3bE15bEJ0MHpfV3NxRWNYWnNXaUhZUVBDOW9fWlI5eld1S3NDQUtTWE5aWmp5ZdIBbEFVX3lxTE9EenFRYlBiSnNLeEtrXzlTaVJHRHVCbEdQTDNZbmE3WU1LTjU2VEwwanN2NGx5NUo3ZFJHc0E3bE15bEJ0MHpfV3NxRWNYWnNXaUhZUVBDOW9fWlI5eld1S3NDQUtTWE5aWmp5ZQ?oc=5" target="_blank" rel="noopener">日, AI 교육 통합 5대 과제…'교사 대체 아닌 지원'</a> <span style="color:#718096;font-size:.86em;">· 하이테크정보 · 10/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTFB2VDJxWm5KM1ZWV05aMmZwTFdPM29yY1Z2MU1FdzBDc2JNSGZuUUpaSFRtMTExaWx6RXczcExnOFU4SWs4QjY1V1Z3NHZKcTNTMG5FR29ZWlYwXzk2c0JDclQxNzZQTnpTZmpXVQ?oc=5" target="_blank" rel="noopener">[경상시론] AI 교육과정, 교사가 설계할 수 있어야 한다</a> <span style="color:#718096;font-size:.86em;">· 경상일보 · 10/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFA1UFJwb3ZQbGlsNEFxODJKSWZjd3VfRnkxbFNpMzJ6T0VQaUp3MEVxQ1RvUEFvakY1WjVjQnd6d0RUR1NlX3JFdXY1bmdvdjM0YWc0ajhLNk5zWW_SAWBBVV95cUxNUHo3U1VOdVJmZkQ5dExVMFBsMjJZcEpKS1laLVRLOVJNZi1NQzUteVNIZjhSWU1FLU5DRk95X2E3a1lkWGRUVi1HbERmbHRSVUgxbXN3V2lxQkM0R1kzVWE?oc=5" target="_blank" rel="noopener">[임기범의 AI 혁신 스토리] AI 교육, 교사 열정만으론 안 돼</a> <span style="color:#718096;font-size:.86em;">· 연합뉴스 · 10/15</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxPZzE0Y2dMYWtiMmx6TEQxVjBpbUpvVVJ5YklNUElFNHhzTS1ZbHJKcER3N3p4bFUwWTFDbGVHM2ZCd2hpbkRITEc1eW1sMXpPenNaMUtWa0JReWM4bndOZGtIbXJBbU5jb1o0YW9rTzFxMkFVdmowSUN4WkQ3LTNqWWxRU1JhcENJNlFHbk8tQ2VPdHFjNGxucHFRZElmZnl0MzZNdC1YN2EwUGs1Tjcwb2NIRmxsbFFKdjlnU0xR?oc=5" target="_blank" rel="noopener">Digital Promise, 교사에게 AI 통제권 주는 데 최대 6억원 보조금 지원</a> <span style="color:#718096;font-size:.86em;">· EdTech Innovation Hub · 10/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMihwJBVV95cUxQbFFvemZST1R5Ui1uUGp0ajAwSGxpUXpnYklTbE0zTnRjbTRnSk9VN0NaOEpnVi1FZFlaM3hpSDVTUjNZMjhaQ3M5bms0emY0cktNd01vQmJ2OTZVdndxd2lXUWd0TGxYQkxJMEZvZW13UDlxQ2ZMM05RLXd0SkJ3X0RCNGZCUE0yYXlQWWFrV2lSUy1SLTk5SXFrRWhUU3pzYjg2TUo4RFdzTXVELVItcGpCMXU5d3BEalpGcUNfRVNEWlN1a2lYZE4zczBCMWhqbi04eEdnbEhoTXVpQ1VhM0ZGOFR6T2VGbzVIajFxTFlidmhyckdqeVEycW8wem15SGtxTnlTRdIBhwJBVV95cUxQbFFvemZST1R5Ui1uUGp0ajAwSGxpUXpnYklTbE0zTnRjbTRnSk9VN0NaOEpnVi1FZFlaM3hpSDVTUjNZMjhaQ3M5bms0emY0cktNd01vQmJ2OTZVdndxd2lXUWd0TGxYQkxJMEZvZW13UDlxQ2ZMM05RLXd0SkJ3X0RCNGZCUE0yYXlQWWFrV2lSUy1SLTk5SXFrRWhUU3pzYjg2TUo4RFdzTXVELVItcGpCMXU5d3BEalpGcUNfRVNEWlN1a2lYZE4zczBCMWhqbi04eEdnbEhoTXVpQ1VhM0ZGOFR6T2VGbzVIajFxTFlidmhyckdqeVEycW8wem15SGtxTnlTRQ?oc=5" target="_blank" rel="noopener">Canadian Teachers' Federation concerned National AI Literacy Initiative puts adoption before safety</a> <span style="color:#718096;font-size:.86em;">· The Manila Times · 10/15</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiogFBVV95cUxOV0xpTTdiS0NVRUw4V1lzTDZXUVN2MFNyZFMyb25VdmJLMENaZldnTjQ0Q2Q1a3NtQXFPeGlfd0o2cnRucUJxOWZQeEd0T1oyRldDSXZjaEtqOU9MVmp1SHpxckJfRzVqcU9kTzFYM2Z2SlVIQWZiV2p4VzBYZDhKVndlTlFrUTI2TnpMbVpWd2ZWaWY5bFRfTkp3dTN4NVJnWWc?oc=5" target="_blank" rel="noopener">뉴욕시 공립학교, 올해 8학년까지 AI 사용 전면 금지</a> <span style="color:#718096;font-size:.86em;">· Gadget Review · 10/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMingFBVV95cUxPeE9YSFc0WnZOa0ZYVXg0YUVOM010emxQdGNGY1FlQTViWUZrY1k0RENLemx2TDNiUWE3M2tVcXVJekx4MlVMVDlBM0lnZVpnX2tHVERjcTB4NFhvUkVHcVZDVXA3dm1zS25uMG1YSzBHd2lkT3VjYlJjSkk4a0ZPcWZvSmozQXozYTQ1VXBINWRVM0FnaG9hbzMxUWhmdw?oc=5" target="_blank" rel="noopener">AI 반발, 저소득층 학생을 뒤처지게 만들 것인가</a> <span style="color:#718096;font-size:.86em;">· Star Tribune · 10/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMikwFBVV95cUxQd3N6Y0NsM2dLWGRHdElKSE81OVZVc2Utald3bm1hUzZ4QWFOdXVBSXZNSGhVazh0NVVtcTVMekdWczlsUTQ4Z2xtYk9aVVpONUFCMGhzWGh1Tk43c0pyM2NFRUVxelZKM2pzcF9TTkx6MmlsbkNuRkJpY2JiVHdaY0NNY2IxSHA2UG9XWUxQN1o1Sk0?oc=5" target="_blank" rel="noopener">AI 리더들의 속도 조절 요구 속, 아이들의 목소리가 필요하다</a> <span style="color:#718096;font-size:.86em;">· Brookings · 10/13</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE54MzJ1cDZ1M0xpN05WZ3ZzVllub2kwR3RUTFkydDgwM0dIMkNiTlRtajU3YUdhMGE5M3dycFVNZW5qNnRvMnRTampmbkM3N2ZYNE4tejgyQnJOT1IwSTM0WNIBYEFVX3lxTE54MzJ1cDZ1M0xpN05WZ3ZzVllub2kwR3RUTFkydDgwM0dIMkNiTlRtajU3YUdhMGE5M3dycFVNZW5qNnRvMnRTampmbkM3N2ZYNE4tejgyQnJOT1IwSTM0WA?oc=5" target="_blank" rel="noopener">초록우산, 아동권리 AI 헌장 선포…"아동 최선의 이익 보장해야"</a> <span style="color:#718096;font-size:.86em;">· 연합뉴스 · 10/13</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-41',
    issue:   4,
    period:  '2026-10-05/2026-10-09',
    label:   '2026년 10월 5일 – 9일',
    title:   '제4호 — 허용과 금지 사이, 먼저 배우는 어른들',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 교육청들이 AI를 두고 정반대의 결정을 내리는 사이 관리자와 교사가 먼저 배우기 시작했고, 세대·대학·성별에 따른 격차를 묻는 기사는 지난주의 두 배로 늘었습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 10월 5일 – 9일 · 티움 위클리 제4호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요.</p>
      <p>티움 사무국장 최주안입니다. 10월 둘째 주였습니다. 미국에서는 AI를 받아들이는 도시와 막는 도시가 같은 주에 나란히 기사에 올랐고, 국내에서는 교육청과 기업이 조직과 리더십을 다시 짜고 있었습니다. 한 주치 뉴스를 모아 다시 읽어 보았습니다.</p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-41.jpg" alt="일러스트 — 동네 도서관 탁자에서 중년의 남성과 어르신이 나란히 앉아 노트북을 보고, 옆의 젊은 여성이 화면을 짚어 주며, 창밖 길가에는 서로 반대쪽을 가리키는 이정표가 서 있는 모습" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">창밖 이정표는 서로 반대쪽을 가리킵니다. 창 안에서는 어른들이 나란히 앉아 먼저 배우고 있습니다.</p>
      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 37건, 해외 33건입니다.</p>
      <svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">10/5(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">10/6(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">10/7(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">10/8(목)</text>
<rect x="78" y="122" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="137" text-anchor="middle">8</text>
<rect x="359.1" y="122" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="137" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">10/9(금)</text>
<rect x="78" y="156" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="171" text-anchor="middle">8</text>
<rect x="359.1" y="156" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="171" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내외 AI교육 담론이 "어떻게 활용하나"에서 "누가, 왜, 어떤 기준으로 가르치나"로 무게중심을 옮기고 있다 — 격차 해소·정책 수립·리더십 교육이 다음 단계의 핵심 키워드다.</li>
        <li><strong>화</strong> — 국내외 모두 AI 교육이 "도입" 단계를 지나 "전담조직·제도화"로 넘어가는 동시에, 세대·기관·대학 간 AI 격차와 신뢰 약화라는 새로운 과제가 함께 떠오르고 있습니다.</li>
        <li><strong>수</strong> — AI 교육이 학부모 특강·학교 정책·글로벌 기업 협업으로 동시에 확산되는 가운데, 정작 핵심 과제는 "AI를 얼마나 쓰느냐"가 아니라 "얼마나 책임있게, 제대로 가르치느냐"로 옮겨가고 있다.</li>
        <li><strong>목</strong> — 국내는 교육청·공공기관 중심의 AI교육 인프라 확충과 수능 부정행위 규제가 속도를 내는 반면, 해외는 청소년 맞춤 AI도구와 K-12 가이드라인 정립을 통해 '사람 중심 AI 교육'의 틀을 다지고 있다.</li>
        <li><strong>금</strong> — 국내는 교육청·도서관·기업이 '누가 AI교육을 주도할 것인가'를 두고 조직개편과 리더십 강화에 나섰고, 해외는 AI 리터러시가 실제 급여·평가방식·정책결정까지 바꾸는 단계로 진입했다—티움에게는 '막연한 두려움'을 '구체적 역량'으로 바꿔주는 콘텐츠의 시장성이 동시에 확인되는 하루다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>같은 질문에 정반대의 답이 나왔습니다</strong> — 이번 주 미국 교육청들의 결정은 서로 반대 방향이었습니다. 보스턴은 <a href="https://news.google.com/rss/articles/CBMif0FVX3lxTFBlUzFmRy1vRGtEczA1b2gycUNOTGFKTkpydWNIcEhzcU02WlpKd2FzVWpzOUl5cjNfN3JRQWVrWkdpTzFMdjZ6cVNaLVBEa2JIN1FiYWNRRXVicmVXX3hLSVJXaUt1STA0M2RIRHQ4WTR4S0FCWldPbHlYcm9aS3M?oc=5" target="_blank" rel="noopener">뉴욕·LA와 달리 공립학교에 AI를 전면 수용</a>했고, 뉴욕과 LA는 <a href="https://news.google.com/rss/articles/CBMidEFVX3lxTE5iRkV4QWpaRFYyMUpjNWdZVGRyVjJxSWQzZlJycjh3aTZOVDFMemtoeXVtcVdoLWRFYUZybFRNYTZyY2hSLUFhbl9vakNpMklaVmFyTjRBcDNiYndJWW1oWFhOX1lnZU1hUW0tbWZpb2xRLW9P?oc=5" target="_blank" rel="noopener">학생의 AI 사용을 제한</a>했습니다. 프레더릭 카운티 교육위원회는 <a href="https://news.google.com/rss/articles/CBMirAFBVV95cUxPazFuQ25US1RSR2E3THNtVWFNM3lzYWlIekx4VS1fZlE4bEZSUUZzYVhCXzVLdmZBZE9Za3dUc2xpYzl1ZW9pUkNZWXJNVlRJUWRjWVF2aXNtWFNJYXFydUpGODhMQ3otb1h5WDlfN2hETDVZcWpLUWJDYUJBbVhCRml0MFlYX0g1VEIzcmR0a29RY2xLdk1jWWFBZktKSWxuU2QyOS1tZlprMFF4?oc=5" target="_blank" rel="noopener">유치원부터 12학년까지 학생의 AI 사용을 금지</a>하기로 의결했습니다. 플로리다에서는 새 AI 규정이 <a href="https://news.google.com/rss/articles/CBMiowFBVV95cUxQTHFVVjhQNnFCcU5NcWw5YnlySzhXdmFleW5uSlMwNmpGNUZWb1c5bTcyWm9PMGw5Qk90ak8taWZ2OEtIa09UMmplNzVSTm52blhrbjRHUzk0ZnZVeWR6OUFDUFNnWW4xUkR3RENyX1hlZUZjTHZzMkZNLWc2bGU5Y2g4VzdIZHJBa1BLYWZrNGFXVGtvdnpOSWlWTlhlWGZ0emdV?oc=5" target="_blank" rel="noopener">교육청에 업무와 비용 부담</a>을 더했다는 보도가 나왔고, 뉴욕시는 <a href="https://news.google.com/rss/articles/CBMi2wFBVV95cUxNZWZPMVVTeE90MHYtRU1VZElvNmRGM3RCbklrLTdkb0I4LVRZR3Z3VnZiOWxSSVRhdWNqaVM1OWJlLTZNV2lYMnNlVjBwRXdKMWp6TVpXNVZiMnYtQl9lRURmMTNKY1k3T2tTZGctdXE5VWw2elpheldOQThpNHlSMzh2eVZrNENjNkM2c085TGU3bF9KaWNacTcxM2VPTm1wVEMta1hGeE41ckt1YkFReDZUeVZoRWVaTUNkbHAwbVBGWlNHY0Fwbi1jbThZUFpDU3htNkxNX1ZOWDQ?oc=5" target="_blank" rel="noopener">1년 안에 K-12 AI 가이드라인을 마련해야</a> 하는 과제를 안았습니다.<br/><br/>국내도 규칙을 세우는 한 주였습니다. 경북교육청은 <a href="https://news.google.com/rss/articles/CBMiVEFVX3lxTE94NmxIUFVoY1BFaVpGa082WU5BeE9BdmM2V3hZYXdqZ1d3ZXBPWGRvZnoxRlVhRjgydHdkelpwU3BWMWRVSWV0Z1VKVDlzX3NfT0tYQQ?oc=5" target="_blank" rel="noopener">AI디지털교육과 신설</a>을 추진하고, 경북교육감은 <a href="https://news.google.com/rss/articles/CBMiY0FVX3lxTFAtR3hkUlN0Q2JvX3dWUTZZQjBSWHExTlRfQ1IzNlp1d2hNR3d2MFVmZHRDOE5xbHJ3QlhaUjJDWkdxb1NhVzBJekhJZGtKekFSb01BSWFqSVA0VHhwQmtFTzRDSQ?oc=5" target="_blank" rel="noopener">정책사업을 절반으로 줄이고 AI교육을 앞에 세웠습니다</a>. 교육부 장관은 수능에서 <a href="https://news.google.com/rss/articles/CBMieEFVX3lxTE9PY3pqUlR0NHAtUERmTGJZUnBVdm1zLVplY1VKdy1YWHR2V0psVEpETVpnY0o1RTZrSGhXMmRZRzRlNG1rSlZvUUtlZmZWR0ZMWXAyeXZrUF9EODQwTFhLM0toa1psTE5EQ1RzMkNQN1dnMG4yYUExTtIBeEFVX3lxTE9PY3pqUlR0NHAtUERmTGJZUnBVdm1zLVplY1VKdy1YWHR2V0psVEpETVpnY0o1RTZrSGhXMmRZRzRlNG1rSlZvUUtlZmZWR0ZMWXAyeXZrUF9EODQwTFhLM0toa1psTE5EQ1RzMkNQN1dnMG4yYUExTg?oc=5" target="_blank" rel="noopener">AI 안경 부정행위가 적발되면 이듬해 응시자격까지 박탈</a>하겠다고 밝혔고, 2026학년도 수행평가에서 <a href="https://news.google.com/rss/articles/CBMiU0FVX3lxTE5UcW9RT0s0NVBIaURDRzlneEVuNEtPdHY3MEdCU2lBdWtxd3NCSEN5bG5NX2MxTlZodmQ2Tm5CbmpydjVmZUJKNl9YX0d4eEt1S3lZ?oc=5" target="_blank" rel="noopener">챗GPT를 어디까지 써도 되는지</a>를 다룬 해설도 나왔습니다. 그 사이 <a href="https://news.google.com/rss/articles/CBMirAFBVV95cUxQaEo2SkVQNGc5ZVp1MEtOX2tXTWppZUtFT1VVSmhkWGxMT0lGRU5RYmJRbm9mbjhzTkxGcVg4RFExVXJmUmlMLVk1RlZkLUl3Z3JxYmhTOTNXRG1teDZnOG9mSlNES1FOMGdjWmV4UllqX243TWlxdlUyNXRvalJiMm1kbElFRmZiem8xRWZvOHFVa1phVUZmOHplNF9KNjBBQkxBa09ydVpGTHpa?oc=5" target="_blank" rel="noopener">중국은 전 학생 AI 교육을 의무화</a>했다는 소식이 전해졌습니다. 아직 정답 정책은 없습니다. 저마다 다른 답을 시험하고 있습니다.<br/><br/></li>
        <li><strong>이끄는 사람이 먼저 배우고 있습니다</strong> — 한 칼럼은 AI 시대 기업 경쟁력이 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE1sZlZJbWdUNFBZSnJpZ1BWUmhhRUhQR0Q4QTJTTk1RZlJ3SnIydmhneFlDbGd1WVJjWFlqZVQzUFdJdVc0ZXBHZnJfb19fTEtmbHdZMGdGTUtCVXRiR1hIRUtsUkE2a1Z0bk1v?oc=5" target="_blank" rel="noopener">관리자의 AI 리터러시</a>에 달려 있다고 썼습니다. 더존비즈온의 한 사장은 <a href="https://news.google.com/rss/articles/CBMic0FVX3lxTFB3QjFLM084SWhNZmtpNmR5UmNIcFh3c1lYYndtdnN1ZDF6aGRZQy1sZ3hkTVhQY1NmbDF3QWtMNFllZThhWV81RklTY2NtNndTR1Brd0Q2UDJLQzc1QjJYREJhRng3SjcyV2p4M0FIUjRnMWfSAXNBVV95cUxQd0IxSzNPOEloTWZraTZkeVJjSHBYd3NZWGJ3bXZzdWQxemhkWUMtbGd4ZE1YUGNTZmwxd0FrTDRZZWU4YVlfNUZJU2NjbTZ3U0dQa3dENlAyS0M3NUIyWERCYUZ4N0o3MldqeDNBSFI0ZzFn?oc=5" target="_blank" rel="noopener">AI 전환의 성패는 리더십에 있고, 잘 쓰는 기업은 6~8%뿐</a>이라고 진단했습니다. 한국전력기술은 <a href="https://news.google.com/rss/articles/CBMiZEFVX3lxTE1MYVppV296XzJfZTlKcFlQNzN2TWk2eF9ienY3RDZpMENVQ1JLVVN5ajdQZEZQd2VuSGt2cXdwcVlua2JndFhrSmNITmdXanI3NTVlNmg3SFAtR244MnJsbWNWd0k?oc=5" target="_blank" rel="noopener">AI 리더십을 강화하고 협력사와 노하우를 나누겠다</a>고 밝혔습니다.<br/><br/>학교도 같습니다. 전남 장성에서는 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5vclJrWUlTQld0dm9PLUhfazVJeGdIdVp4TmNWSURtcW5hczBYR18tODcyV0ZUSURsUUREaHA4X29YeFdvQzBLQU0wT1Y3a3NLSTB4RlhoREFNS0ZwWGtJYV9ON1BHOUtqa1M1cw?oc=5" target="_blank" rel="noopener">학교 관리자 39명이 AI를 활용한 학교경영 실습</a>을 했고, 강원에서는 <a href="https://news.google.com/rss/articles/CBMiaEFVX3lxTE15aVhtb2JVdWlqTFlIZ2tXNEJoLVRNSmlMVEhmd1BYbDJwVl9qeVlMLUxYbUhHUDI4bVc5VlUtVzZOWGxFRDhvMVVLOTJHRG9INlF2MFl2a1hFc3AwaFRuSDRCdHpRMGtY?oc=5" target="_blank" rel="noopener">청소년지도자 대상 생성형 AI 직무교육</a>이 열렸습니다. 미국 플로리다애틀랜틱대는 <a href="https://news.google.com/rss/articles/CBMiYkFVX3lxTE9DamhlQnRSaUNsalpjQllMLTk0bk9SUzdhVUlTamVqNUY2d19HX2w0V21yWm9nNDlpd0hwc0ZxSmpfRndGZldlUG1mWTJDVS1ubThwQkhpOE5NMkxHblhTT2Fn?oc=5" target="_blank" rel="noopener">570만 달러 규모로 교사들의 AI 리터러시</a>를 키운다고 합니다. 한 조사에서 교사들은 <a href="https://news.google.com/rss/articles/CBMikAFBVV95cUxORVE4OWlBVWRGS0FqT1FJYlpRYXBhWUlMaXRNOXBaX2FOaHA2eUR5TXg5allSNktKZ3U0bnFIZUJVX1J5dEM2Nms3YkI0S0gtZWJ4MlNiakJ1Q2swOVZLd1phZHBDQWtSeG9CRExvdXhfZUg3bzhLM1NQMnJtQm5WZ0t0SG9KRVRHVzdHYzVFT28?oc=5" target="_blank" rel="noopener">기술 금지보다 실질적인 활용 가이드와 지원</a>을 원한다고 답했습니다. 하버드 교육대학원은 AI가 바꾸는 것은 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE9PMGI1clFVTVl4dXJtREpmdVI2bXNxWUdMb0ZUYWxkUXBrZ3pEUUZjRXNHcWgwX1V3aG5YbjhLelAtcVZXMjdpaC1PTlR3M2dpNkRqWjhxRkJ1bU1Ua3ZyRXFCWjVzR1FJYWxObTFnRnA?oc=5" target="_blank" rel="noopener">기술 자체가 아니라 가르치고 배우는 방식</a>이라고 짚었습니다.<br/><br/></li>
        <li><strong>격차는 세대와 대학과 성별을 따라 갈라지고 있습니다</strong> — 한 연속 보도는 <a href="https://news.google.com/rss/articles/CBMiVEFVX3lxTE5NTUNyVGpRd19ZZDlrWTdsR2l5NjVaWmxsSXNGMmc2UElMWXUyVW8tSVpxaHhrVmhYeFpXY1FhbzNrdzRjYUFMYnhfaEdqWEZZR21SSw?oc=5" target="_blank" rel="noopener">키오스크도 버거운 고령층이 '디지털 미로'에서 길을 잃고 있다</a>고 전했고, 같은 기획에서 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5xWDcxaHpxNDFtZ250aS15eVRrOGN5RFR4SXloMW9JZWZMdDJ0c3BHT3VCYUt6WXNEM0NIaHNjcmYwcERoNHRFTDJOX0E2VnRwa0F0UUtmRE1JaTM3RGF0WEZhV3hLdzU5R2RIMQ?oc=5" target="_blank" rel="noopener">대학마다 AI 접근권이 전면 지원부터 미지원까지 갈린다</a>는 사실도 드러났습니다. 여성의 AI 사용이 남성보다 적은 이유로는 <a href="https://news.google.com/rss/articles/CBMiY0FVX3lxTE5meGg5QkVOZXRLMXgxdlB0YlZyaF9yYzlyRDVNMU9QU3dsR25CWEhtR3NwaTI5ZTBpczh2a2RLb2lEU2kzY0lCVk83YUYtR2dvOUhieXBDWkE4LTRtWEZzZ09TQQ?oc=5" target="_blank" rel="noopener">도구 접근과 학습시간의 격차</a>가 꼽혔습니다.<br/><br/>메우려는 손길도 있었습니다. 구미보건소는 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5sR3RSLW0zcU1CRm5uZzBMOEJoN1dqdm5xbXJaejNqaHBvVjFCV2RhS1JKQWNJcDZtMmRqMWJGR3V5WHRDMTM1RmtfeXBXYUtWcDB4WklaeXgtb29qYTFxa0NKU2tIdms?oc=5" target="_blank" rel="noopener">어르신 맞춤형 AI·ICT 교육</a>을 마쳤고, 서울 도곡정보문화도서관은 이번 주에만 세 번 기사가 날 만큼 <a href="https://news.google.com/rss/articles/CBMibkFVX3lxTFB6OGRTYW1BMGg2OUVScHM2R29vY1ZzVFlPRnNCQTVYM2R4QUtRNXZKSDNGZ2RqOUxkTWh0ZzlVTVpHalk5YWFoY1NRNGMyYlY4NHVlWWRrbXdrRXZOdnJ3S1lPNGcxbnRuLTcwNW5R?oc=5" target="_blank" rel="noopener">시니어 대상 AI 리터러시 교육</a>을 이어 가고 있습니다. KERIS와 초록우산은 <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE1PaTUtaEgtTnpBMEg1Z2VtdFVsME54ODJ2LTBZUDd4bGxGNEpITUdOTmxERnFOa1RKSmFmSXprUUdJbE5KZlBTR3ppTnBMTjdhcTVTVG5YZGduZWt1NHZJ?oc=5" target="_blank" rel="noopener">AI·디지털 교육격차 해소</a>를 위해 손을 잡았습니다. 다만 한 보도는 AI·디지털 교육비 사용처 <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTFBOOGNFQVRaQWt3Rk91eEJCWmc3d2NvNEN3S1pQNlhKSmZHNC1oam5Gbk1YQ0hVUXBZTThQU3FfajU2bzlmYWw3WnplRXNrMmJxcEZLWFVoQms2dHRfVWhn0gFfQVVfeXFMUE44Y0VBVFpBa3dGT3V4QkJaZzd3Y280Q3dLWlA2WEpKZkc0LWhqbkZuTVhDSFVRcFlNOFBTcV9qNTZvOWZhbDdaemVFc2syYnFwRktYVWhCazZ0dF9VaGc?oc=5" target="_blank" rel="noopener">상위 60곳 중 전문기관이 4곳뿐</a>이라고 짚었습니다. 예산이 있어도, 제대로 가르칠 자리가 함께 있어야 합니다.</li>
      </ul>

      <p>한 가지 더, <strong>잘 쓰는 법보다 생각하는 힘</strong>을 묻는 목소리도 이어졌습니다. 한국 AI교육이 <a href="https://news.google.com/rss/articles/CBMiVEFVX3lxTE5aYndFOGZoTFQ4MmdlS0FBZGg3dnZUYk1pRDVVZHB1Y0V2SzFxV2NfUjlLaC1oOGZRZnUwc181TVRhMFNKZldJdUVxS0MwY2hUN0c5dA?oc=5" target="_blank" rel="noopener">'활용 역량'에 치중돼 있다</a>는 지적이 나왔고, 교육에 절실한 것은 <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTFBWSVZyb0FwQ0I5SzJzOHVhWkRXTmhUYlVERWMxNktOVE94bUlUSlcySWN4WjA3VlAtVnBsREk4enhuTUdNa09aU1JCVzc5U1BwbzRXZDhEbW4yYktWNFZz0gFfQVVfeXFMUFZJVnJvQXBDQjlLMnM4dWFaRFdOaFRiVURFYzE2S05UT3htSVRKVzJJY3haMDdWUC1WcGxESTh6eG5NR01rT1pTUkJXNzlTUHBvNFdkOERtbjJiS1Y0VnM?oc=5" target="_blank" rel="noopener">AI가 아니라 계몽</a>이라는 칼럼도 실렸습니다. MIT 보고서는 AI가 <a href="https://news.google.com/rss/articles/CBMiwgFBVV95cUxOMTZKYWlodXNXb3pCMkgtcWNLQXBKOXlOdHdHbV9IUlNSXzIxcGVzVDh3UTNaZV9KTWdweTdBV1piamJudXlUV3RSak5UNzgwaVRoVmhQUjZvZzRZVUFveE1LaE52OENNeC1PZWxjbUR5ZVVZTkdhdWhCN0FILWJ4azhOUkVwdXNjNnBXVlVIOHRyR3BPQ0Z0ZHc2X19zVHdFNUFuWjEwOWs1a090MlE3QnV1dmhYZGp2X1pNNEVlNXk5dw?oc=5" target="_blank" rel="noopener">교수와 학생 사이의 신뢰를 약화</a>시키고 있다고 분석했고, 미국 대학가에서는 <a href="https://news.google.com/rss/articles/CBMiiwFBVV95cUxPMWlTT0R3ellSdW1yc0NHWjFkNzFlZS1iX282eWJDdE05eHZRLUtUX1Q2RnJjRGNabmt0MUxTeS1GRVJnTzVKUTFYRG1SZi01Q1pKTUNaWEM2blJlUkJMTjk2b0xHUUY3M1V2dzItY3N5WWh1cXJ5Sk9kVGxUOWwzU0NYSG8ySDhNdVhB?oc=5" target="_blank" rel="noopener">손글씨 과제와 구술시험이 다시 늘고</a> 있습니다. 청소년들이 AI를 두려워하면서도 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE42S0phQkpWQnp2NHZFWmtUMy1hTm5CX0t5M1ItdUtLMDM4dUk3ZlZMU0NXVFdvdnlidkpQNDg1NE42TGphRDhjY2hyeDF0RmtmbGxkb04zS0JzS25hR1NwZA?oc=5" target="_blank" rel="noopener">그 두려움을 준비로 잇지 못한다</a>는 분석도 있었습니다.</p>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
      <svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">22</text>
<text class="lb" x="140" y="59" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="45" width="175.9" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="333.9" y="59">9</text>
<text class="lb" x="140" y="89" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="75" width="175.9" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="333.9" y="89">9</text>
<text class="lb" x="140" y="119" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="105" width="175.9" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="333.9" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">격차·형평</text>
<rect x="150" y="135" width="156.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="314.4" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="165" width="136.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="294.8" y="179">7</text>
<text class="lb" x="140" y="209" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="195" width="78.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="236.2" y="209">4</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="39.1" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="197.1" y="239">2</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>정책·가이드라인</strong>으로 22건이었습니다. 지난주 18건보다 더 늘었습니다. <strong>교사·리더의 역할</strong>, <strong>사고력·정서·의존 경고</strong>, <strong>기업·직장 AI교육</strong>이 9건씩으로 뒤를 이었습니다. 눈에 띄는 것은 <strong>격차·형평</strong>입니다. 지난주 4건에서 8건으로 두 배가 되었습니다. 반면 <strong>리터러시 제도화</strong>는 11건에서 4건으로 줄었습니다. "모두에게 가르치자"는 선언보다, 아직 누가 닿지 못했는지를 묻는 기사가 많아진 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>허용할지 금지할지는 아직 아무도 정답을 모릅니다. 그래서 먼저 배운 어른이 곁에 있어야 합니다.</strong></p>
      <p>같은 주에 한 도시는 AI를 받아들이고, 다른 도시는 막았습니다. 어느 쪽이 옳은지 지금 말하기는 어렵습니다. 다만 어느 쪽을 택하든 남는 일이 있습니다. 교실에서, 회사에서, 동네 도서관에서 그 결정을 사람에게 풀어 주는 일입니다. 이번 주 기사들이 관리자와 교사, 지도자의 배움을 유난히 많이 다룬 것도 그 때문이라고 읽었습니다.</p>
      <p>격차 기사가 두 배로 늘어난 것도 마음에 남습니다. 키오스크 앞에서 머뭇거리는 어르신, 학교에 따라 달라지는 대학생의 접근권. 티움이 지난달 용인 기흥의 북카페에서 연 <a href="news.html#news-aischool-1-review">AI 수다방</a>도 그런 분들 옆에 앉는 자리였습니다. 이번 주 수요일에는 같은 북카페에서 두 번째 수다방을 열었습니다. 이번에는 AI를 어디까지 쓸지, 얼마나 믿어도 되는지를 두고 의견을 나누었습니다. 정책이 정해지기를 기다리지 않고, 지금 옆에 있는 사람들과 같이 묻고 같이 해 보는 일입니다.</p>
      <p>스코틀랜드의 첫 AI 교사는 학생들에게 <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBydy04SDFQSUFmbVJucXkxMVN0QVZWdTNWb1FxWFEtSWc0cGRNcENjVW9rQ1dPUWtoUlQtZ2VBWVlrYUJ4X3k1alJySExlZHNtOFRWeW1rTDVqemc?oc=5" target="_blank" rel="noopener">"AI 말을 다 믿지 말라"</a>고 경고했다고 합니다. 도구를 가르치는 사람이 도구를 의심하는 법도 함께 가르치고 있습니다. 규칙보다 사람이 먼저 서는 한 주가 되시기를 바랍니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMif0FVX3lxTFBlUzFmRy1vRGtEczA1b2gycUNOTGFKTkpydWNIcEhzcU02WlpKd2FzVWpzOUl5cjNfN3JRQWVrWkdpTzFMdjZ6cVNaLVBEa2JIN1FiYWNRRXVicmVXX3hLSVJXaUt1STA0M2RIRHQ4WTR4S0FCWldPbHlYcm9aS3M?oc=5" target="_blank" rel="noopener">보스턴, 뉴욕·LA와 달리 공립학교에 AI 전면 수용</a> <span style="color:#718096;font-size:.86em;">· The Boston Globe · 10/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMidEFVX3lxTE5iRkV4QWpaRFYyMUpjNWdZVGRyVjJxSWQzZlJycjh3aTZOVDFMemtoeXVtcVdoLWRFYUZybFRNYTZyY2hSLUFhbl9vakNpMklaVmFyTjRBcDNiYndJWW1oWFhOX1lnZU1hUW0tbWZpb2xRLW9P?oc=5" target="_blank" rel="noopener">뉴욕·LA, 확산되는 AI 속에서 학생 AI 사용 제한</a> <span style="color:#718096;font-size:.86em;">· The Herald Insight · 10/7</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMirAFBVV95cUxPazFuQ25US1RSR2E3THNtVWFNM3lzYWlIekx4VS1fZlE4bEZSUUZzYVhCXzVLdmZBZE9Za3dUc2xpYzl1ZW9pUkNZWXJNVlRJUWRjWVF2aXNtWFNJYXFydUpGODhMQ3otb1h5WDlfN2hETDVZcWpLUWJDYUJBbVhCRml0MFlYX0g1VEIzcmR0a29RY2xLdk1jWWFBZktKSWxuU2QyOS1tZlprMFF4?oc=5" target="_blank" rel="noopener">Frederick County School Board votes to ban AI use for pre-K through 12th grade students</a> <span style="color:#718096;font-size:.86em;">· FOX 5 DC · 10/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi2wFBVV95cUxNZWZPMVVTeE90MHYtRU1VZElvNmRGM3RCbklrLTdkb0I4LVRZR3Z3VnZiOWxSSVRhdWNqaVM1OWJlLTZNV2lYMnNlVjBwRXdKMWp6TVpXNVZiMnYtQl9lRURmMTNKY1k3T2tTZGctdXE5VWw2elpheldOQThpNHlSMzh2eVZrNENjNkM2c085TGU3bF9KaWNacTcxM2VPTm1wVEMta1hGeE41ckt1YkFReDZUeVZoRWVaTUNkbHAwbVBGWlNHY0Fwbi1jbThZUFpDU3htNkxNX1ZOWDQ?oc=5" target="_blank" rel="noopener">뉴욕시, K-12 AI 가이드라인을 1년 안에 마련해야 할 과제</a> <span style="color:#718096;font-size:.86em;">· Education Week · 10/8</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiVEFVX3lxTE94NmxIUFVoY1BFaVpGa082WU5BeE9BdmM2V3hZYXdqZ1d3ZXBPWGRvZnoxRlVhRjgydHdkelpwU3BWMWRVSWV0Z1VKVDlzX3NfT0tYQQ?oc=5" target="_blank" rel="noopener">경북교육청, AI디지털교육과 신설…2027년 조직개편 추진</a> <span style="color:#718096;font-size:.86em;">· v.daum.net 외 · 10/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMieEFVX3lxTE9PY3pqUlR0NHAtUERmTGJZUnBVdm1zLVplY1VKdy1YWHR2V0psVEpETVpnY0o1RTZrSGhXMmRZRzRlNG1rSlZvUUtlZmZWR0ZMWXAyeXZrUF9EODQwTFhLM0toa1psTE5EQ1RzMkNQN1dnMG4yYUExTtIBeEFVX3lxTE9PY3pqUlR0NHAtUERmTGJZUnBVdm1zLVplY1VKdy1YWHR2V0psVEpETVpnY0o1RTZrSGhXMmRZRzRlNG1rSlZvUUtlZmZWR0ZMWXAyeXZrUF9EODQwTFhLM0toa1psTE5EQ1RzMkNQN1dnMG4yYUExTg?oc=5" target="_blank" rel="noopener">최교진 "수능서 AI 안경 적발 시 이듬해 응시자격도 박탈"</a> <span style="color:#718096;font-size:.86em;">· 뉴시스 · 10/8</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE1sZlZJbWdUNFBZSnJpZ1BWUmhhRUhQR0Q4QTJTTk1RZlJ3SnIydmhneFlDbGd1WVJjWFlqZVQzUFdJdVc0ZXBHZnJfb19fTEtmbHdZMGdGTUtCVXRiR1hIRUtsUkE2a1Z0bk1v?oc=5" target="_blank" rel="noopener">[시시각각] AI 시대의 기업 경쟁력, 관리자의 AI 리터러시가 좌우한다</a> <span style="color:#718096;font-size:.86em;">· 영남일보 · 10/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMic0FVX3lxTFB3QjFLM084SWhNZmtpNmR5UmNIcFh3c1lYYndtdnN1ZDF6aGRZQy1sZ3hkTVhQY1NmbDF3QWtMNFllZThhWV81RklTY2NtNndTR1Brd0Q2UDJLQzc1QjJYREJhRng3SjcyV2p4M0FIUjRnMWfSAXNBVV95cUxQd0IxSzNPOEloTWZraTZkeVJjSHBYd3NZWGJ3bXZzdWQxemhkWUMtbGd4ZE1YUGNTZmwxd0FrTDRZZWU4YVlfNUZJU2NjbTZ3U0dQa3dENlAyS0M3NUIyWERCYUZ4N0o3MldqeDNBSFI0ZzFn?oc=5" target="_blank" rel="noopener">[현장] 지용구 더존 사장 'AI 전환 성패는 리더십…잘 쓰는 기업 6~8%뿐'</a> <span style="color:#718096;font-size:.86em;">· 데일리한국 · 10/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5vclJrWUlTQld0dm9PLUhfazVJeGdIdVp4TmNWSURtcW5hczBYR18tODcyV0ZUSURsUUREaHA4X29YeFdvQzBLQU0wT1Y3a3NLSTB4RlhoREFNS0ZwWGtJYV9ON1BHOUtqa1M1cw?oc=5" target="_blank" rel="noopener">장성 학교 관리자 39명, AI 활용 학교경영·업무경감 실습</a> <span style="color:#718096;font-size:.86em;">· 호남교육신문 · 10/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYkFVX3lxTE9DamhlQnRSaUNsalpjQllMLTk0bk9SUzdhVUlTamVqNUY2d19HX2w0V21yWm9nNDlpd0hwc0ZxSmpfRndGZldlUG1mWTJDVS1ubThwQkhpOE5NMkxHblhTT2Fn?oc=5" target="_blank" rel="noopener">FAU Leads $5.7M Initiative to Boost Literacy, Prepare Educators for AI</a> <span style="color:#718096;font-size:.86em;">· Florida Atlantic University · 10/9</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiVEFVX3lxTE5NTUNyVGpRd19ZZDlrWTdsR2l5NjVaWmxsSXNGMmc2UElMWXUyVW8tSVpxaHhrVmhYeFpXY1FhbzNrdzRjYUFMYnhfaEdqWEZZR21SSw?oc=5" target="_blank" rel="noopener">키오스크도 버거운데…'디지털 미로'에 길 잃은 고령층</a> <span style="color:#718096;font-size:.86em;">· 이투데이 · 10/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5xWDcxaHpxNDFtZ250aS15eVRrOGN5RFR4SXloMW9JZWZMdDJ0c3BHT3VCYUt6WXNEM0NIaHNjcmYwcERoNHRFTDJOX0E2VnRwa0F0UUtmRE1JaTM3RGF0WEZhV3hLdzU5R2RIMQ?oc=5" target="_blank" rel="noopener">[단독] 대학 따라 'AI 접근권' 갈렸다…전면 지원부터 미지원까지 천차만별</a> <span style="color:#718096;font-size:.86em;">· 이투데이 · 10/6</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiY0FVX3lxTE5meGg5QkVOZXRLMXgxdlB0YlZyaF9yYzlyRDVNMU9QU3dsR25CWEhtR3NwaTI5ZTBpczh2a2RLb2lEU2kzY0lCVk83YUYtR2dvOUhieXBDWkE4LTRtWEZzZ09TQQ?oc=5" target="_blank" rel="noopener">[더테크 픽] 여성의 AI 사용이 남성보다 적은 이유는…"도구 접근·학습시간 격차"</a> <span style="color:#718096;font-size:.86em;">· 더테크 · 10/5</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTFBOOGNFQVRaQWt3Rk91eEJCWmc3d2NvNEN3S1pQNlhKSmZHNC1oam5Gbk1YQ0hVUXBZTThQU3FfajU2bzlmYWw3WnplRXNrMmJxcEZLWFVoQms2dHRfVWhn0gFfQVVfeXFMUE44Y0VBVFpBa3dGT3V4QkJaZzd3Y280Q3dLWlA2WEpKZkc0LWhqbkZuTVhDSFVRcFlNOFBTcV9qNTZvOWZhbDdaemVFc2syYnFwRktYVWhCazZ0dF9VaGc?oc=5" target="_blank" rel="noopener">[단독] AI·디지털 교육비인데 비AI 강좌도 ‘OK’…“사용처 상위 60곳 중 전문기관 4곳”</a> <span style="color:#718096;font-size:.86em;">· 경향신문 · 10/7</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-40',
    issue:   3,
    period:  '2026-09-28/2026-10-02',
    label:   '2026년 9월 28일 – 10월 2일',
    title:   '제3호 — 선언은 많고, 가르칠 사람은 적다',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 국내는 대학·정부의 발표가 이어졌고 해외는 도입 뒤의 부작용을 이야기했습니다. 그 사이에서 "누가 곁에서 가르칠 것인가"가 가장 큰 물음이었습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 9월 28일 – 10월 2일 · 티움 위클리 제3호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요.</p>
      <p>티움 사무국장 최주안입니다. 9월이 10월로 넘어간 한 주였습니다. 대학과 정부, 교육청의 발표가 유난히 많았고, 그 옆에는 "그런데 누가 가르칩니까"라는 물음이 나란히 놓여 있었습니다. 한 주치 뉴스를 모아 다시 읽어 보았습니다.</p>

      <p style="margin:22px 0 6px;"><img src="assets/images/weekly/wk-2026-40.jpg" alt="일러스트 — 북카페 탁자에서 청년이 어르신 옆에 앉아 노트북을 함께 보고, 옆 사람 곁에는 빈 의자가 있으며, 창밖 멀리 연단에서는 발표문이 흩날리는 모습" width="1600" height="900" style="width:100%;height:auto;border-radius:8px;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">멀리서는 발표가 쏟아지고, 가까이에서는 누군가 옆에 앉습니다. 그리고 아직 비어 있는 의자가 있습니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 36건, 해외 34건입니다.</p>
      <svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">9/28(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">9/29(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="69" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">9/30(수)</text>
<rect x="78" y="88" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="103" text-anchor="middle">8</text>
<rect x="359.1" y="88" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="103" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">10/1(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">10/2(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내외 모두 AI 교육 논의가 "허용이냐 금지냐"를 넘어 "누구에게 어떻게 가르칠 것인가"로 이동하고 있으며, 특히 성인·중장년층과 청소년 각각에 맞춘 AI 리터러시 프로그램 수요가 빠르게 커지고 있다.</li>
        <li><strong>화</strong> — 해외에서는 "AI를 금지할 것인가, 제대로 가르칠 것인가"를 둘러싼 실험과 논쟁이 이어지는 반면, 국내는 지자체·대학의 AI 전환 실행력과 세대·직군별 리터러시 격차 해소가 새로운 사업 기회로 부상하고 있다.</li>
        <li><strong>수</strong> — 대학·기업·정부가 일제히 "AI 중심 전환"을 선언하는 동시에, 학부모·학생은 과몰입과 검증 부족을 우려하는 이중적 흐름이 뚜렷하다—티움이 강조해온 '균형 잡힌 AI 리터러시'가 그 어느 때보다 설득력을 갖는 시점이다.</li>
        <li><strong>목</strong> — 국내는 대학·교육청·정부가 앞다퉈 AI 교육 협력·인프라를 발표하는 '선언의 계절'인 반면, 해외는 이미 도입된 AI가 교실 신뢰·교사 역할·정책 공백 같은 '실전 부작용'을 드러내는 단계로 넘어가고 있다.</li>
        <li><strong>금</strong> — 국내외 모두 AI교육을 빠르게 확산시키는 동시에, 교사 부족·학습효과 논란·조직 구조조정 같은 '속도 대 신중함'의 갈등이 동시에 드러나고 있다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>국내는 '선언', 해외는 '부작용'을 이야기했습니다</strong> — 과기정통부가 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5oVV9odkI5c1FjMFpoLVpyR2ZmOXN3SGtVWW5ydWxtT0h1YzhEa0llM3ZFZ1AyMjUzYS10R3pIMWJrbmJFSDFPUk9LUzJRUFphVVJUSkQ3c0NNcEpob3FvaWNJbm5ZaTg?oc=5" target="_blank" rel="noopener">AI중심대학 18개교와 AX대학원 15개교</a>를 출범시켰고, EBS와 가천대는 <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTFA2aVc4b04wcGl3Q3JyNHFXOXVMX2FtUnE2MlFsdnNNVUx3TFFvR0diVzd6R1RwSnJSXzRTcWNXczQ5RS15SUttcHM4VmZjZE93QWEtVUxR?oc=5" target="_blank" rel="noopener">전 국민 AI 리터러시 확산</a>을 위해 손을 잡았습니다. 교육부 장관은 <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE1ocW45SXFaYUVMa29OMHE4bnFxMUFmdF9WWTJYTFNiOWpjbDNYLWRtMFZ1cFdqdjA0SHA2T1FCM3VKVGNKNUp4cHBTOWlVTzJJd2dkcGxFSUNaX1I4LUM40gFfQVVfeXFMTWhxbjlJcVphRUxrb04wcThucXExQWZ0X1ZZMlhMU2I5amNsM1gtZG0wVnVwV2p2MDRIcDZPUUIzdUpUY0o1SnhwcFM5aVVPMkl3Z2RwbEVJQ1pfUjgtQzg?oc=5" target="_blank" rel="noopener">에스토니아·UAE와 AI·평생교육 협력</a>을 논의했고, 충남도는 <a href="https://news.google.com/rss/articles/CBMieEFVX3lxTE9QY2MxcEVqSGRoYk9NSG8tcENVNzNSNE5nMnBrUmdVVW1UZGxvVGxFZVlZc3lqalJpVWtBak9aN0dBcG85R2VaUm0ydldJWmx5NmkzZzhrbEFNajg1TjFldENzVk0wSFREWnNaY0FVTnd5emxZWXkxMtIBeEFVX3lxTE9QY2MxcEVqSGRoYk9NSG8tcENVNzNSNE5nMnBrUmdVVW1UZGxvVGxFZVlZc3lqalJpVWtBak9aN0dBcG85R2VaUm0ydldJWmx5NmkzZzhrbEFNajg1TjFldENzVk0wSFREWnNaY0FVTnd5emxZWXkxMg?oc=5" target="_blank" rel="noopener">'AI 대전환' 과제 219건</a>을 발굴했습니다.<br/><br/>같은 주 해외 기사들은 이미 들여놓은 뒤의 이야기였습니다. 구글이 학교에 AI 도구를 적극 보급한 뒤 <a href="https://news.google.com/rss/articles/CBMie0FVX3lxTE1GQ1g3MkhsR1VXWmJvLXU2UDYyMVR5ekl6aFJPc21nZW9GZUN6S2JwQkJNdHFFbHMtS2E3MlFTNnEtWFpsZHhRX2lhWVBsTEpZbm5ENGZha0hqb3hoT21aT0hLQ1FrSHdXVWJMUXB6R0pFeXphTnZqQ05VRQ?oc=5" target="_blank" rel="noopener">학생들조차 "너무 지나쳤다"고 말한다</a>는 보도가 나왔고, 에듀테크 업계가 <a href="https://news.google.com/rss/articles/CBMilgFBVV95cUxQb0lCZWg4dU9uSnFCa0pzRkVJbHlvVGwxcE5EeFJfOFBnV3FfaTdOeG5jd3lrNE1WSkN2OE5CUERTQ05Wd3luVVJmQmpxR3ZtRTRvNnM4MWhXblphUkYwYUd0bUpBTTRaSDZiYnhlSmN3ZkxDcnlsaUd1eUIzWVpQN2NKWXcxWnRNMmc2SVk4LXI3VUpzdVE?oc=5" target="_blank" rel="noopener">효과를 충분히 검증하지 않은 채 AI 통합을 서두른다</a>는 연구도 있었습니다. 미국 학교들이 <a href="https://news.google.com/rss/articles/CBMigAFBVV95cUxOOWNZbE4tY1FmOHFscFk2Yy1aU3JORnJrbDZRckc2amkzajd6UTF5eFJ6ZWs5UmtTMDVvdTVzWTFPZ2k4UDZVdmlLenNxMUpUZlBQV3RnSU5aQkFpaUFPa0Vual85aHJ1bk9YOWl2XzVFQVN6RWdqamx4MXJiLWhHRw?oc=5" target="_blank" rel="noopener">뚜렷한 근거도 정책도 없이 AI를 실험하고 있다</a>는 지적, 텍사스에서 <a href="https://news.google.com/rss/articles/CBMiiwFBVV95cUxQR09zMlZ5UnhuWGJuNkZUUUszMW1NZHNGTUJUdWZBWkZ0NEVYZ0RmOHpWS21HZ1JNalU1RDBqRG9Vbnl6OU84Mlg1WHpZNVNiaTdMNnlSWkJiQTdIV0RTaEo4N0trcHFKOW1YNnJ4djNBS0xXWFdHdWVEZ3o4T182N0tlVENqNXEzTE9z?oc=5" target="_blank" rel="noopener">주교육위가 의문을 제기한 AI 학습도구가 공립학교에 시범 도입됐다</a>는 보도도 이어졌습니다. 발표하는 일과 교실에서 겪는 일 사이에는 시차가 있습니다.<br/><br/></li>
        <li><strong>가르칠 사람의 자리가 비어 있습니다</strong> — 국내에서는 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBfRURMeVlqYTVHZmk4SUR0QUNSU2xzb2JKX3VkQzVwTXhUMzQwU0NySjRTRWVPT04xVDA2eXYxbU5sNGpoNF9CSWpXc1gxQ1ZlTlJXX0RkUmk1VUM5dnVUUHhIYTJnZmc?oc=5" target="_blank" rel="noopener">AI를 가르칠 교사가 턱없이 부족하다</a>는 문제 제기가 나왔고, <a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBKaUJJQ3BUV01RMnFoeHlNVmF6ZHluZm5ZMkpPZEY2LWdCZTZyMEVOTlNoRkU4MUJ2MmZrVjdIX3U3akZBRG5xREZkc3FTUGhya2VhYVRQNVB6Mk0?oc=5" target="_blank" rel="noopener">정보교사가 없는 학교의 학생은 무엇을 잃는가</a>라는 물음도 교육 쟁점으로 올라왔습니다. 해외의 한 주장은 더 직접적입니다. <a href="https://news.google.com/rss/articles/CBMiswFBVV95cUxQMzJVNmhhbE52Snl6aTQ2dHhOSGplWmFseGN1NnhSeVB1S2lXWW9uN1RYSWItWnM2Z2RoM2duUGlrcEpyei03RjRveHQ1R01aM1MwS01FSUkwMHFtRi16TU5rMUJJM2Ytd0FIZ0hBcFBNZUN3ZHhDZ21lNWJuMTdvbEVTekh6WWhRVTNlLUQyRFp0emlJQjFKRFBYZ2M1czB2OGFkMmdDSmRaNDAyVElVYUhORQ?oc=5" target="_blank" rel="noopener">AI가 교육을 망치는 것이 아니라 준비되지 않은 교사가 문제</a>라는 것입니다.<br/><br/>빈자리를 다르게 메우려는 시도도 있었습니다. 시카고에는 <a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxONTRzeXVPYnZjcWNHajZoaXFBeGU2UnlTWm1nUUhfd3Vkc1d1NzU3bkRPY0JXYzhoTFFrUTNEdVhoLXFpeDNqaTU0MTlBcjg0NTRCc1A3OEVtTGJUX25pZk13RmZPVk8zX05KX0tzSjhZMlBBa19ZOTRrYVVaU18wS1Rn?oc=5" target="_blank" rel="noopener">교사 없이 AI가 수업을 이끄는 학교</a>가 실제로 문을 열었습니다. 그러나 같은 날 다른 기사는 <a href="https://news.google.com/rss/articles/CBMiqAFBVV95cUxQRk9iNU5IeHcxRVZEbUZnZnJUZWpGTk9hN2hHSGd5MFZkaE1pQ2VSV0VNMXV1M0lkSjdPZU5Bc1BpeGhJQ2ZldVFqNUFDUjRobEtDdUt0MzJFQnRFeDRmd0dDMjBtQ3NGM3A4WUhnMEplc3V2dEFDZ29DM3ZnbXlZUmEzZHNJWUctOEk3UjY3ZUNyV3ZwX0Y2Z1F2azFFem5fNEk5Sk13ZXA?oc=5" target="_blank" rel="noopener">AI 부정행위에 대한 의심이 학생과 교사 사이의 신뢰를 흔들고 있다</a>고 전했고, 국내에서는 <a href="https://news.google.com/rss/articles/CBMiXEFVX3lxTE1lOUREZHp2aFo3U1JnbTAtWThJOV9tUUFpQUFVdzNqT1g2blNzQldIWGo2UGJwcExVSnhYR2NadmVxZWlrdkl4ZGZacjktLTBjZXFRd1BwM1BwUWJi?oc=5" target="_blank" rel="noopener">"AI가 틀리면 누구 책임인가"</a>를 묻는 기획이 실렸습니다. 미국 마린카운티 학군이 <a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxPaEt0Y3lqMEdaLVJUdDdPcXdxUUV6ZWF0NnV5ck5TWkhfZWRBNzNWQUFrczR6MEFyWDlPa2NtOHlDNlNxRmhGWGVETGE3WmdNMEhHMnhpaWZlV1VWNGtqT0RacUQtWUxNbS1PS3NZUHJ6dlhGOEppdE94bHNKM28wMFRFSFl3U2ZYMUtiUWVqMlZLdFRT?oc=5" target="_blank" rel="noopener">교직원 대상 AI 교육</a>부터 시작한 것은 그래서 눈에 띕니다.<br/><br/></li>
        <li><strong>배움의 자리가 학교 밖 어른에게로 넓어지고 있습니다</strong> — 국내 조사에서 <a href="https://news.google.com/rss/articles/CBMiT0FVX3lxTE1LQVhGNXhvVmhfajBJSTh2b3hxLTNYOGp0SnI5VzBjODlGa1F0WEhnNWdxSFZkNUpLUnFVV0xMZzJCTFp2bUROWVRJSHUxMkU?oc=5" target="_blank" rel="noopener">노년층의 85%가 AI를 배우면 새 기회가 생긴다</a>고 답했습니다. 천안시 공무원 AI 교육에는 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE4xeGkwcVpQRkV3dW1wVlVDRzhHc2hkVW9qckdDZkRlM3l4ZmFDeE9LY0V3UjRzRE1TZnUyYkY2eGQ0aTlsWmVpM0VtRnF0TUdDelIzUWxCUERta2Q2VG5zUGxZSTFZckJYX0E?oc=5" target="_blank" rel="noopener">정원 500명에 650명이 몰렸고</a>, 중장년 재취업 지원에는 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE50Z0VKdnNFdWhRQlJrcUlJa3ZJU2xhVzNLYlFqUzJLWWxWMk5jN01UaGZUZzJRMXZfZFVfeFh4bk16Q3Q1Rm1WeGhIbVI4enlJcGJ4ZzNxTGtKdw?oc=5" target="_blank" rel="noopener">AI 활용 취업 준비</a>가 들어갔습니다. 미국에서는 AI를 두려워한 직장인들이 <a href="https://news.google.com/rss/articles/CBMixgFBVV95cUxQeDZYM0oyNmRIeXRRNnhIT3kxRHlxT1ZsTEJLeEdKenk2ZHhEMlYzdFJXQ2Zsd3JkYWFKdV80cE5HR21pNXBzUFFqajM2a3pvZzYtU2dGRTdoMHh2dmRqdXh1RDJlX29RZ3p5NDlDWVhtWGNYWU9kYlgxUUtaVUFkanMyNHVTWk5ONDkwUGhEbWlxQjRpQUtfaHM4eEdjVVhnOGlpX2xuMHA3WmgtTnVkM1kzT3JSMWxMekJ4QTRMY1hENGp5OFE?oc=5" target="_blank" rel="noopener">'사람만이 할 수 있는 일'을 찾아 다시 학교로</a> 돌아가고 있습니다.<br/><br/>한 칼럼은 AI 시대의 학교는 <a href="https://news.google.com/rss/articles/CBMimAFBVV95cUxQTVM4bHRKMGcxbTcxWXQ1X0tjRGpPZXZKUWxlbE92dkVidTBvY1V0QzZMaDgwSE45R2FFTkd2dUhoM0dGU1h1TGVoazhObHdWakdKVjZTOXJnSXNTSFoyQm5NUUgxU2VlRHNhdFZENkNzb0RDZnFNeUU2OUlQdHNidE1adVBIRnhOd0pRME5udGdmaDVia19xZA?oc=5" target="_blank" rel="noopener">졸업으로 끝나지 않는다</a>고 썼습니다. 다만 한 기고는 AI·디지털 격차가 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTFBvbGs4NVZqd21kX0liUFlYeERLOEtiaTBHUW93Y2ZTVW8wZzl5X0YzSzdmNDYtcmdxakNiUllhd1VVZ1ItQ2lBUUc2VkdkMEhDQWVuaW1XTG12dw?oc=5" target="_blank" rel="noopener">'연결'이 아니라 '참여'의 문제</a>라고 짚었고, 경기도의회에서는 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTE9xNkJvcnhtbjFLcUp5RmZZU0xTRHhpX2VvNld0ai1OZkpGU0E3N1VDRDV5NlFpVjJ2MUpqZ2dMMHZwTndRNkFVd1VTaU85M0pzdmhtZ1dqWV9HUjRCM2hKcQ?oc=5" target="_blank" rel="noopener">"AI 격차가 삶의 격차가 되지 않도록"</a> 하자는 논의가 있었습니다. 배우고 싶은 마음은 이미 있습니다. 남은 것은 그 마음이 닿을 자리입니다.</li>
      </ul>

      <p>한 가지 더, <strong>생각과 마음을 지키자는 목소리</strong>는 이번 주에도 이어졌습니다. 학생들이 직접 선언하는 <a href="https://news.google.com/rss/articles/CBMiRkFVX3lxTE5qSlN3SVUzN3FySUpFeWJUUHVXWXY4bThSRDJiME5FSUVjOWxpREwtWXlCY0JoLVdZNjNDUnpSRXlndjEwVlE?oc=5" target="_blank" rel="noopener">'폰프리' 실험이 1,246개교로 번졌고</a>, 의성의 학부모들은 AI 시대 자녀교육의 핵심으로 <a href="https://news.google.com/rss/articles/CBMib0FVX3lxTE5nV3BVMEpjMklpazFyVmZxUk51d0pNS1RoR181RWlaeXlwV0ZQNjZYdDQzODNpWmNqdUNjTmc4cS1PR0NWaGJzT2JKeGlVSi1jS1piYmM2S2xaWmxZUks1bTZzb2xSUE9WWjRQcmg5Zw?oc=5" target="_blank" rel="noopener">스스로 생각하는 힘과 마음 건강</a>을 꼽았습니다. 해외 조사에서는 <a href="https://news.google.com/rss/articles/CBMiqgFBVV95cUxPVzQyUjJVbUtTaE9oc1NJb0RsS2lNMk8tOERKTnJMT1UxeEtuWjdtaS1VQzhiRnE0TWZRVkszaUZjTlhhYjM3WGs1bzFJOGdlNDVUWjJpSmVlX2dxRWxvcEExWU1YUkxxMTQ1S05RcnZlVnVPM0R6LVk2TG9vcXlKU3lxVF85Rll0TG9lR2FmbHpFNEViWWktdV80aGhDbzNvQThaN1RGVFV4Zw?oc=5" target="_blank" rel="noopener">학부모 4명 중 3명이 자녀가 숙제에 AI를 쓴다</a>고 답했습니다.</p>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
      <svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">18</text>
<text class="lb" x="140" y="59" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="45" width="262.8" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="420.8" y="59">11</text>
<text class="lb" x="140" y="89" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="75" width="262.8" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="420.8" y="89">11</text>
<text class="lb" x="140" y="119" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="105" width="238.9" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="396.9" y="119">10</text>
<text class="lb" x="140" y="149" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="135" width="143.3" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="301.3" y="149">6</text>
<text class="lb" x="140" y="179" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="165" width="143.3" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="301.3" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">격차·형평</text>
<rect x="150" y="195" width="95.6" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="253.6" y="209">4</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="95.6" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="253.6" y="239">4</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>정책·가이드라인</strong>으로 18건이었습니다. 지난주 11건에서 크게 늘었습니다. <strong>기업·직장 AI교육</strong>과 <strong>리터러시 제도화</strong>가 11건씩으로 뒤를 이었고, <strong>교사·리더의 역할</strong>은 지난주 6건에서 10건으로 늘었습니다. 지난주 가장 많았던 <strong>사고력·정서·의존 경고</strong>는 12건에서 6건으로 줄었습니다. 제도와 발표가 앞에 서고, 그것을 맡을 사람에 대한 질문이 뒤따른 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>선언은 충분히 나왔습니다. 이제 비어 있는 것은 곁에서 가르칠 사람의 자리입니다.</strong></p>
      <p>대학을 지정하고 협약을 맺는 일은 필요합니다. 그러나 이번 주 해외 기사들은 그다음에 무슨 일이 생기는지를 먼저 보여 주었습니다. 도구는 빨리 들어오고, 검증과 신뢰는 천천히 따라옵니다. 그 사이를 메우는 것은 결국 사람입니다. 교사 없는 학교가 문을 연 날, 교사와 학생 사이의 신뢰가 흔들린다는 기사가 함께 실린 것이 저는 우연으로 읽히지 않았습니다.</p>
      <p>어른들의 배움도 같습니다. 500명 자리에 650명이 몰리고, 노년층의 85%가 기회라고 답합니다. 배우고 싶은 사람은 많습니다. 티움이 지난달 용인 기흥의 북카페에서 연 <a href="news.html#news-aischool-1-review">AI 수다방</a>도 그 마음을 만나는 자리였습니다. 강의를 듣는 자리가 아니라 옆에 앉아 같이 해 보는 자리였습니다. 이번 주 뉴스를 읽으며, 큰 선언과 작은 자리가 서로를 필요로 한다는 생각을 했습니다.</p>
      <p style="margin:22px 0 6px;"><img src="assets/images/news/sudabang1-05.jpg" alt="TIEUM AI 수다방 — 휴대폰 화면을 함께 보며 일대일로 도와주는 모습" style="width:100%;height:auto;border-radius:8px;border:1px solid #e2e8f0;" loading="lazy" decoding="async"></p>
      <p style="margin:0 0 24px;font-size:13px;color:#718096;">9월 22일, 용인 기흥 북카페에서 연 첫 AI 수다방. 옆에 앉아 같이 해 보는 자리였습니다.</p>
      <p>김포대의 한 프로그램은 <a href="https://news.google.com/rss/articles/CBMidEFVX3lxTE1PRE9uSG0wTjlxUkt2cWl5TTRpTW9CWjdJODduUXhSYVB1STcyRFZma01sbkMzRGh1QzduNHdNbEhMZUtNQUw2MVdvWXE2c3JNeFZuR2x6UERYNnhkZEh2UlRqRnNoWk85MERDRkxjMDZDQVh20gF0QVVfeXFMTU9ET25IbTBOOXFSS3ZxaXlNNGlNb0JaN0k4N25ReFJhUHVJNzJEVmZrTWxuQzNEaHVDN240d01sSExlS01BTDYxV29ZcTZzck14Vm5HbHpQRFg2eGRkSHZSVGpGc2haTzkwRENGTGMwNkNBWHY?oc=5" target="_blank" rel="noopener">'배우는 AI'를 넘어 '내 진로를 찾는 AI'로</a> 방향을 바꾸었다고 합니다. 무엇을 가르칠지보다 누구 곁에서, 무엇을 위해 가르칠지를 먼저 묻는 한 주가 되시기를 바랍니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5oVV9odkI5c1FjMFpoLVpyR2ZmOXN3SGtVWW5ydWxtT0h1YzhEa0llM3ZFZ1AyMjUzYS10R3pIMWJrbmJFSDFPUk9LUzJRUFphVVJUSkQ3c0NNcEpob3FvaWNJbm5ZaTg?oc=5" target="_blank" rel="noopener">과기정통부, 대학 교육 AI 중심 전환 본격화...AI중심대학 18개교·AX대학원 15개교 출범</a> <span style="color:#718096;font-size:.86em;">· 인공지능신문 · 9/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTFA2aVc4b04wcGl3Q3JyNHFXOXVMX2FtUnE2MlFsdnNNVUx3TFFvR0diVzd6R1RwSnJSXzRTcWNXczQ5RS15SUttcHM4VmZjZE93QWEtVUxR?oc=5" target="_blank" rel="noopener">EBS, 가천대와 전 국민 AI 교육 확산 맞손</a> <span style="color:#718096;font-size:.86em;">· 지디넷코리아 · 10/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMie0FVX3lxTE1GQ1g3MkhsR1VXWmJvLXU2UDYyMVR5ekl6aFJPc21nZW9GZUN6S2JwQkJNdHFFbHMtS2E3MlFTNnEtWFpsZHhRX2lhWVBsTEpZbm5ENGZha0hqb3hoT21aT0hLQ1FrSHdXVWJMUXB6R0pFeXphTnZqQ05VRQ?oc=5" target="_blank" rel="noopener">구글의 학교 AI 확산, 학생들조차 "너무 지나쳤다"고 말하다</a> <span style="color:#718096;font-size:.86em;">· wsj.com · 10/2</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilgFBVV95cUxQb0lCZWg4dU9uSnFCa0pzRkVJbHlvVGwxcE5EeFJfOFBnV3FfaTdOeG5jd3lrNE1WSkN2OE5CUERTQ05Wd3luVVJmQmpxR3ZtRTRvNnM4MWhXblphUkYwYUd0bUpBTTRaSDZiYnhlSmN3ZkxDcnlsaUd1eUIzWVpQN2NKWXcxWnRNMmc2SVk4LXI3VUpzdVE?oc=5" target="_blank" rel="noopener">연구: 에듀테크, 효과 검증 없이 AI 통합을 서두르고 있다</a> <span style="color:#718096;font-size:.86em;">· EdSurge · 9/30</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMigAFBVV95cUxOOWNZbE4tY1FmOHFscFk2Yy1aU3JORnJrbDZRckc2amkzajd6UTF5eFJ6ZWs5UmtTMDVvdTVzWTFPZ2k4UDZVdmlLenNxMUpUZlBQV3RnSU5aQkFpaUFPa0Vual85aHJ1bk9YOWl2XzVFQVN6RWdqamx4MXJiLWhHRw?oc=5" target="_blank" rel="noopener">학교들, 근거도 정책도 없이 AI 실험 중</a> <span style="color:#718096;font-size:.86em;">· NPR · 9/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBfRURMeVlqYTVHZmk4SUR0QUNSU2xzb2JKX3VkQzVwTXhUMzQwU0NySjRTRWVPT04xVDA2eXYxbU5sNGpoNF9CSWpXc1gxQ1ZlTlJXX0RkUmk1VUM5dnVUUHhIYTJnZmc?oc=5" target="_blank" rel="noopener">[이슈 제안] AI 가르칠 교사 턱없이 부족, 어떻게 해결할 것인가?</a> <span style="color:#718096;font-size:.86em;">· 교육플러스 · 10/2</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiW0FVX3lxTFBKaUJJQ3BUV01RMnFoeHlNVmF6ZHluZm5ZMkpPZEY2LWdCZTZyMEVOTlNoRkU4MUJ2MmZrVjdIX3U3akZBRG5xREZkc3FTUGhya2VhYVRQNVB6Mk0?oc=5" target="_blank" rel="noopener">[오늘의 교육쟁점] '정보교사' 없는 학교 학생은 뭘 잃을까…AI 시대 '교육격차' 괜찮나</a> <span style="color:#718096;font-size:.86em;">· 더에듀 · 9/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiswFBVV95cUxQMzJVNmhhbE52Snl6aTQ2dHhOSGplWmFseGN1NnhSeVB1S2lXWW9uN1RYSWItWnM2Z2RoM2duUGlrcEpyei03RjRveHQ1R01aM1MwS01FSUkwMHFtRi16TU5rMUJJM2Ytd0FIZ0hBcFBNZUN3ZHhDZ21lNWJuMTdvbEVTekh6WWhRVTNlLUQyRFp0emlJQjFKRFBYZ2M1czB2OGFkMmdDSmRaNDAyVElVYUhORQ?oc=5" target="_blank" rel="noopener">AI가 교육을 망치는 게 아니라, 준비되지 않은 교사가 문제다</a> <span style="color:#718096;font-size:.86em;">· PR Newswire · 9/29</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiggFBVV95cUxONTRzeXVPYnZjcWNHajZoaXFBeGU2UnlTWm1nUUhfd3Vkc1d1NzU3bkRPY0JXYzhoTFFrUTNEdVhoLXFpeDNqaTU0MTlBcjg0NTRCc1A3OEVtTGJUX25pZk13RmZPVk8zX05KX0tzSjhZMlBBa19ZOTRrYVVaU18wS1Rn?oc=5" target="_blank" rel="noopener">시카고에 교사 없는 AI 주도 학교 개교</a> <span style="color:#718096;font-size:.86em;">· CBS News · 10/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiqAFBVV95cUxQRk9iNU5IeHcxRVZEbUZnZnJUZWpGTk9hN2hHSGd5MFZkaE1pQ2VSV0VNMXV1M0lkSjdPZU5Bc1BpeGhJQ2ZldVFqNUFDUjRobEtDdUt0MzJFQnRFeDRmd0dDMjBtQ3NGM3A4WUhnMEplc3V2dEFDZ29DM3ZnbXlZUmEzZHNJWUctOEk3UjY3ZUNyV3ZwX0Y2Z1F2azFFem5fNEk5Sk13ZXA?oc=5" target="_blank" rel="noopener">AI 부정행위 의심이 학생-교사 관계를 해친다</a> <span style="color:#718096;font-size:.86em;">· Education Week · 10/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiT0FVX3lxTE1LQVhGNXhvVmhfajBJSTh2b3hxLTNYOGp0SnI5VzBjODlGa1F0WEhnNWdxSFZkNUpLUnFVV0xMZzJCTFp2bUROWVRJSHUxMkU?oc=5" target="_blank" rel="noopener">노년층 85% "AI 배우면 새 기회"…기대가 우려의 4배</a> <span style="color:#718096;font-size:.86em;">· v.daum.net · 9/28</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE4xeGkwcVpQRkV3dW1wVlVDRzhHc2hkVW9qckdDZkRlM3l4ZmFDeE9LY0V3UjRzRE1TZnUyYkY2eGQ0aTlsWmVpM0VtRnF0TUdDelIzUWxCUERta2Q2VG5zUGxZSTFZckJYX0E?oc=5" target="_blank" rel="noopener">천안시 공무원 'AI 열공' 뜨겁다…500명 교육에 650명 몰려</a> <span style="color:#718096;font-size:.86em;">· 충청매일 · 10/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMixgFBVV95cUxQeDZYM0oyNmRIeXRRNnhIT3kxRHlxT1ZsTEJLeEdKenk2ZHhEMlYzdFJXQ2Zsd3JkYWFKdV80cE5HR21pNXBzUFFqajM2a3pvZzYtU2dGRTdoMHh2dmRqdXh1RDJlX29RZ3p5NDlDWVhtWGNYWU9kYlgxUUtaVUFkanMyNHVTWk5ONDkwUGhEbWlxQjRpQUtfaHM4eEdjVVhnOGlpX2xuMHA3WmgtTnVkM1kzT3JSMWxMekJ4QTRMY1hENGp5OFE?oc=5" target="_blank" rel="noopener">AI를 두려워한 직장인들, '사람만이 할 수 있는 일' 찾아 다시 학교로</a> <span style="color:#718096;font-size:.86em;">· The Washington Post · 10/1</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTFBvbGs4NVZqd21kX0liUFlYeERLOEtiaTBHUW93Y2ZTVW8wZzl5X0YzSzdmNDYtcmdxakNiUllhd1VVZ1ItQ2lBUUc2VkdkMEhDQWVuaW1XTG12dw?oc=5" target="_blank" rel="noopener">[기고] AI·디지털 생활격차, 연결 아닌 참여 문제</a> <span style="color:#718096;font-size:.86em;">· 파이낸셜뉴스 · 9/29</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-39',
    issue:   2,
    period:  '2026-09-21/2026-09-25',
    label:   '2026년 9월 21일 – 25일',
    title:   '제2호 — AI 없이 생각하는 시간',
    summary: '이번 주 국내외 AI·교육 뉴스 63건. 가드레일과 큰 투자가 이어지는 사이, "AI 없이도 생각하는 힘"을 어떻게 지킬지가 가장 큰 화두였습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 9월 21일 – 25일 · 티움 위클리 제2호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요.</p>
      <p>티움 사무국장 최주안입니다. 이번 주 화요일, 티움은 용인 기흥의 한 북카페에서 첫 AI 수다방을 열었습니다. 이웃들과 마주 앉아 AI를 같이 써 본 그 주에, 세상은 AI 교육을 두고 어떤 이야기를 했는지 한 주치 뉴스를 모아 다시 읽어 보았습니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>63건</strong>의 기사를 읽었습니다. 국내 36건, 해외 27건입니다. 화요일 브리핑은 국내 기사 7건으로 짧았습니다.</p>
      <svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">9/21(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">9/22(화)</text>
<rect x="78" y="54" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="69" text-anchor="middle">7</text>
<rect x="324.0" y="54" width="0.0" height="22" rx="4" fill="#F5A623"/>
<text class="lb" x="334.0" y="69">7건</text>
<text class="lb" x="68" y="103" text-anchor="end">9/23(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">9/24(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">9/25(금)</text>
<rect x="78" y="156" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="171" text-anchor="middle">8</text>
<rect x="359.1" y="156" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="171" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — 국내외 모두 AI를 학교에 '얼마나 빨리' 들여놓을지보다 '어떻게 안전하고 사려 깊게' 들여놓을지로 논의의 무게중심이 옮겨가고 있다.</li>
        <li><strong>화</strong> — 국내외 모두 AI 교육의 초점이 '도구 활용법'에서 '생각하는 힘·리더십·정서적 안전장치'로 옮겨가고 있으며, 교사·관리자 대상 AI역량 강화가 새로운 격전지로 떠오르고 있다.</li>
        <li><strong>수</strong> — 국내외 모두 'AI 교육을 할 것인가'는 이미 지나간 질문이 됐고, 이제는 '누가 격차 없이, 누가 책임감 있게 가르치는가'가 핵심 경쟁력으로 떠오르고 있습니다.</li>
        <li><strong>목</strong> — AI 리터러시는 더 이상 '기술 활용법'이 아니라 신뢰, 정책, 리더십, 법·제도의 문제로 확장되고 있으며, '인간 중심'이라는 철학이 국내외 교육 현장의 새로운 표준어가 되고 있다.</li>
        <li><strong>금</strong> — 국내외 모두 "AI를 누구에게, 어떻게 가르칠 것인가"가 핵심 화두로 떠올랐다 — 공무원·소상공인·청소년·초등학생까지 대상별 맞춤 교육과 거버넌스 논의가 동시에 진행 중이다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>AI '없이' 배우는 시간이 다시 설계되고 있습니다</strong> — KAIST 총장이 <a href="https://news.google.com/rss/articles/CBMigwFBVV95cUxPTkxRZ29NQ3JRVzgxVEdZaTFjOUpQc29PazJiM1QteHNIVU51RE9nZ3k2ejN0eVFyZ0ZnLUdabWdxUG80OGlTRnotTGNOWmN2NHFJRjkzRmVQSDBqZFBnZHI3VE14X2F3RXI5QWFtdGpSVGJpbHBaZnVjRzcyd2Q3U1VVQQ?oc=5" target="_blank" rel="noopener">내년부터 AI를 쓰지 않는 수업을 시작</a>하겠다고 밝혔습니다. 월스트리트저널의 한 칼럼은 학생들에게 <a href="https://news.google.com/rss/articles/CBMijwFBVV95cUxOV1V0NVk3R2FQYlVySkRkWDVLQVZ0WEE1UDdiZHpkQmhSa2F0UlhSdmE1RGlibXdDaDdmUTFLbGJPR3FpdXR4Y1podTVzbmFhVFRwdnVwUHA4cHZGMGR5cE5QZUNxYzBacVhKaWJoNU83VTJ6YVB3ZkxVQUM4bzFsZG1IeWp5XzlDYnJfMGQ5dw?oc=5" target="_blank" rel="noopener">AI와 함께, AI 없이, AI에 대해 생각하는 법</a>을 모두 가르치자고 했고, 국내에서도 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTFB1ZEsxNlRUNHd1ZkE2VFhqRmdycGVsOHcxeXQwcVg5ajZJcmZ2eHJIbkVwbTFHM0tuU1ZINTNzQ1BoUDZ6VkRwN0p4Vk1lX21ETWlyVEF6djJxS0Vyd1I0NmphX0JuamhZM3lOam13c2PSAXRBVV95cUxOUm43WGNvRlByX0hiNUR4ZEFJaklCRlVnT25mN2NpYWJ5XzFFRjAzbERCYktCQ3FqblB0MF9TeU5hN3BuYWtNa2ZySUhZT0NXejFpVnctckxlVmRHcGMzSER1UnhZbXZBVTE4Z2J4VGFGaXNQeQ?oc=5" target="_blank" rel="noopener">“정답 주는 AI에서 생각 키우는 AI로”</a> 가야 한다는 목소리가 나왔습니다.<br/><br/>이유는 분명합니다. 일본 고베대 실험에서는 <a href="https://news.google.com/rss/articles/CBMidEFVX3lxTE95aDJUbFR4Z2FMbE44M0F5bVBwUFBJaVg2S3Q3ZTViTVdTbTUtMklGSGl0Ulh3Ykxhd1Z6V0d4aHg1cUJrbXlhUE5FX2NtSmE5V2RTLXJvdnNFdDBOWUxXb05KckREUmFZZmIydUt2U1Y5aWY00gF0QVVfeXFMT3loMlRsVHhnYUxsTjgzQXltUHBQUElpWDZLdDdlNWJNV1NtNS0ySUZIaXRSWHdiTGF3VnpXR3hoeDVxQmtteWFQTkVfY21KYTlXZFMtcm92c0V0ME5ZTFdvTkpyRERSYVlmYjJ1S3ZTVjlpZjQ?oc=5" target="_blank" rel="noopener">AI가 반론을 내놓자 3명 중 1명이 판단을 바꿨고</a>, 영국에서는 <a href="https://news.google.com/rss/articles/CBMifkFVX3lxTFBTV1lKdFZjYzdNY3pPNmQ1SUtUcnpyenE2R0lLVUo0ODR0Q0R2RGdYMFBBcXRZQnVtREhnSVpaWU5pVnVqMnRfMFhWN09lODBkSlN0ZXN4ak9TM0pfYlBEVUhuMjdSeEdZNW5JVVFGNkt1Q0hsNkRxZnlmWWNfdw?oc=5" target="_blank" rel="noopener">청년 절반가량이 AI를 사람보다 더 신뢰한다</a>고 답했습니다. <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE85UGlRc0x4ODUtT3hCX0JuSjMwc0thSURBS1lYU2JXcnAwbExpRnd1d29xYnpLakVoZ2EyTGZ5ZjkxRWpRckpJbENEdXRDNFNuZnJnaVlsdE1zZTlNWFV3Z0hTU181aWVUbGww0gFrQVVfeXFMTzlQaVFzTHg4NS1PeEJfQm5KMzBzS2FJREFLWVhTYldycDBsTGlGd3V3b3FiektqRWhnYTJMZnlmOTFFalFySklsQ0R1dEM0U25mcmdpWWx0TXNlOU1YVXdnSFNTXzVpZVRsbDA?oc=5" target="_blank" rel="noopener">AI에 고민을 털어놓는 청소년의 정서적 의존</a>을 막을 안전장치 논의도 시작됐습니다. 편리함이 커질수록, 스스로 생각하는 시간은 일부러 지켜야 하는 것이 되었습니다.<br/><br/></li>
        <li><strong>가이드라인이 '가드레일'이 되었지만, 짐은 교실에 남았습니다</strong> — 플로리다주는 <a href="https://news.google.com/rss/articles/CBMihwJBVV95cUxNWHJCYmJnWUJtV2JhV0tCaGlsbE40QmlfWmlOZHBrN2N1ZXdzS1N1bkpaQ2F3eXFLWGdRU0V2a21yVHJDckxJNjdaMEZXdm1WVFBjeVBKWEF6dURHNDEwVjhqbkRBOEZZT0VPWjFEN0tNS202ajRBLWd6UWxnVWRfakcwcm5BUEZ0ZHBlZzE5SEljcDY3bnFkVUs5MkRYOWVHMzkzQVRsQ09WY0tSbWRzM0VZX0lHS3V3OGpjX251N0huSTJkdDhLbkZ6Q3FmVFdQYjFYSThOSzl0Z1o5OVYwZi11Tmk0RFkzQ0k0cnNxV3hLemQxYWh6UGw0QV9JN1VSYWttOTJYc9IBhwJBVV95cUxNWHJCYmJnWUJtV2JhV0tCaGlsbE40QmlfWmlOZHBrN2N1ZXdzS1N1bkpaQ2F3eXFLWGdRU0V2a21yVHJDckxJNjdaMEZXdm1WVFBjeVBKWEF6dURHNDEwVjhqbkRBOEZZT0VPWjFEN0tNS202ajRBLWd6UWxnVWRfakcwcm5BUEZ0ZHBlZzE5SEljcDY3bnFkVUs5MkRYOWVHMzkzQVRsQ09WY0tSbWRzM0VZX0lHS3V3OGpjX251N0huSTJkdDhLbkZ6Q3FmVFdQYjFYSThOSzl0Z1o5OVYwZi11Tmk0RFkzQ0k0cnNxV3hLemQxYWh6UGw0QV9JN1VSYWttOTJYcw?oc=5" target="_blank" rel="noopener">내년 7월까지 유치원~12학년 학교에 AI 가드레일 마련을 의무화</a>했고, 미국 하원에서는 <a href="https://news.google.com/rss/articles/CBMiyAFBVV95cUxOTldtWTJpeGtaWTlSOURSQzhDNlFWTk5YandoS1dqM1JGLTBHQUswNFB1VjlvLUNlODB6NENveTJMeDJUZlZPSTlzV0JVZnVGTFN1cWx1OUdGTm15ZDFNRUxnRFFmRFNWaDUyZjQxZUlBYWNMLVE3TVFIV1J1ekVSVkFsSVk4SmNwVjdaTFBKWkNPMFZWQU84QUs0QkNGNUdkSXNmQU5hWG55SjhzdURnblp5aVhPWWliMFVDVElROVRMYlBLSHJ1VQ?oc=5" target="_blank" rel="noopener">교육·노동 현장의 AI 가드레일 법안</a>이 나왔습니다. 유럽평의회는 교육 분야 AI 거버넌스 지침 <a href="https://news.google.com/rss/articles/CBMipgFBVV95cUxPQ29KeE1ERWlqblN6M2ZLTXRrMTByMmhxVVZsMXRyb3ozd1Q2cHhnNDFmOVc2QXEyNFgzSUFwMTBycXBublk4UW0zSnlDOGpNbGxHQUNSSHVHWmUzNW42ekhmV1BOZmZEeTEzeDFKRE01YlBmeDRMQW83Q1VYUmRpcEJPZW1zOG9oY0hpNEFfOVhMM3hxVld0X0IydGFsdzZsS08wN1Fn?oc=5" target="_blank" rel="noopener">‘나침반’</a>을, 미국 CDT는 <a href="https://news.google.com/rss/articles/CBMinwFBVV95cUxNZHFQOTV5ZjFkR1pHcFVTRWY0UldQMXlPRzlKMFFZSnN1RGtLYlZ0TGVXOFdfUlNBRTZQTUZWTmFMQl9KRHl5WEU1Mk8wNk5sd2VnNDBCQWFIWjNPWF9BYWFsT1BBT0thajFUZ3pPZlFYWGg4MUs0TEFYREdDdzlERGVHNUpXV3M5VVdJOFlQUDJGUXdmX0V5enB6N2ZSc1k?oc=5" target="_blank" rel="noopener">학교 리더를 위한 책임 있는 AI 툴킷</a>을 내놓았습니다.<br/><br/>그런데 같은 주의 다른 기사들은 현장의 온도를 보여 줍니다. 여러 주정부가 AI 활용을 권하면서도 <a href="https://news.google.com/rss/articles/CBMifEFVX3lxTFBMaTVQeGNXbEFvU1lZWDdZLVZVTFNKY0tSQjZVb0dUSndZRk9CbzZwZlZFSEJYT3ZjXzYyMnA0Mm1DdGQ0SWxGVW96UnRFUHFWZ1ZIOS0wc0dwREFBbmJ3YUdjbEJIbXBfMkZGaXM2QXd1UTFOZ3dGMmlGMUc?oc=5" target="_blank" rel="noopener">부정행위 대책은 교사 개인에게 맡기고</a> 있고, 국내에서는 AI 디지털교과서를 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxQYmJBdW5jRU8wMWZCVjA4UFd6SE96S09tMklYaHZtSGZFNFkwWGF1NnhKRk5Wb1k1UHNOOC15ZEo1aW9Xd2ZmcHZkN1hEWWVGNTQwQ3V0cy1qbGIzTFZsMEptSWxfRVdHRGFTbm1ScVRQTXN0N1pmQVBEMElicWNENG5rSkx1XzZ4OXhwaWlIN0gtcVlMenp5X0JIWnA?oc=5" target="_blank" rel="noopener">실제 수업에 쓰는 학교가 5%</a>에 그쳤습니다. 규칙과 교과서가 준비되는 속도를 교실이 따라가지 못하고 있습니다.<br/><br/></li>
        <li><strong>큰돈이 들어오는 만큼, 격차의 질문도 날카로워졌습니다</strong> — 게이츠재단이 <a href="https://news.google.com/rss/articles/CBMimgFBVV95cUxNRkt5czRKUVZOQ1lieGxaTkwxOGY3c3dMRm5pRUFVR2ZkMkl5bE1ON0NpUW94bVZlUFlnZ3hDN2g5aUo0TUNSWGlKd0wtWjZYeDJsT3RlOUdGU0F4X2RJOTQ5Y2lZU1Z3M1ZDMTBhY0ZBaHV6cElJR2NFS1BDNWxwbEFWSE9nNmNLOHdEWnlPT0ZuaDN0dHlPSGJn?oc=5" target="_blank" rel="noopener">학교 AI에 4억 달러</a>를, 버라이즌이 <a href="https://news.google.com/rss/articles/CBMigwFBVV95cUxNVXZ2YWtBSWkyaUxDRE1vWGdzeFNuVkwwOWVsLXdsQzRCa1RmMjdkVndiYTRwRXhYZnVYYmltOTgxUG9YcGpmeHlHT2JVVXhPU2ZBa1lFUDlCMHhfQVd4UDhyUjJMeXZwSkowc1lrR0g3UmNqTHBvamtCV0wzanFEZ0dmcw?oc=5" target="_blank" rel="noopener">7000만 달러 규모의 무료 AI 교육</a>을 발표했고, 구글은 유엔과 함께 <a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9YanJBMUE4R0s2Q1dFbmxsQ21NS19MYjFhakE0WXkyTnBoQTU0Q2FJdUsxOEd0QVNRWjd1UG5wellKcEhWRGQ3TzA5N1BUaGRqSFNSaDZTY1hlTVFQWTJla1BfUjlGb00?oc=5" target="_blank" rel="noopener">80개국에 무료 AI 강좌 10만 개</a>를 풀었습니다. 캐나다는 <a href="https://news.google.com/rss/articles/CBMijAFBVV95cUxNSlBxeDhfa2sySnFvSHlYamJoRkJFOXB1VEpQZ3prQTVIbGp4MFJWb2tpSFUxRjE3Tll0M002SnlBWTZWakRQYk4yYU5xZzA5RThZOEpUV2RNUm5sZzJnMlppa05QTGlGRjBudVczVmY0ZExZcDJYcDI4N1ZuRXc4NDZNbGFpMng0bGpxYg?oc=5" target="_blank" rel="noopener">1300만 달러 규모의 국가 AI 리터러시 사업</a>을 시작했습니다.<br/><br/>그러나 국내 설문에서는 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE9xQ0hGZ1ZrcmpRRTBWSE5jd3Rfdk5WRkwteGFia25Pd1EwM1M5cXVtWUdQZnlZSG5hR1lUYUgzeHZCVHNOanNnRGFySWdIQQ?oc=5" target="_blank" rel="noopener">73%가 개인 간 AI 격차가 커질 것</a>이라고 답했고, 세계경제포럼은 <a href="https://news.google.com/rss/articles/CBMigwFBVV95cUxNTG5RQ3pSQWJMM0l1czh6dXo0NlFmWWtkOE9WZUx3c3dSQng3U28xNGdPY09iWlRfWUp4YU1vcDFKNHlEWHBoc1UyRV8yUXlSNnZCWHpjcFB6UjJNemdJRG9SU1h4N29qcWtVUng4UW9aeGJ2dUlPd0h4Unh5ZmYtQktlcw?oc=5" target="_blank" rel="noopener">다음 격차가 ‘배움’과 ‘소득’ 사이에서 생긴다</a>고 진단했습니다. AI를 ‘생각 파트너’로 잘 쓰는 쪽이 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE5DbDkyMllmX0VUZ1FpbmlucXJ2TGdnVVZQeFhNM2JJdmJBWVg2N3RLZjlBRGw0a0MtX2F3RUl2LXpleWNDbERRX3N4U2pkcV85b1YzMndvS1E4T0p0U1hsRWJDSEljWDhQeWlBVNIBbEFVX3lxTE5DbDkyMllmX0VUZ1FpbmlucXJ2TGdnVVZQeFhNM2JJdmJBWVg2N3RLZjlBRGw0a0MtX2F3RUl2LXpleWNDbERRX3N4U2pkcV85b1YzMndvS1E4T0p0U1hsRWJDSEljWDhQeWlBVA?oc=5" target="_blank" rel="noopener">오히려 우등생</a>이라는 조사도 있었습니다. 기회를 나누어 주는 일과 기회가 닿는 일은 다른 일입니다.</li>
      </ul>

      <p>한 가지 더, <strong>배움의 자리가 넓어지고 있습니다</strong>. 제주도는 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTE9RdzdrekpXc3dLT3BmcTY5WWtXWDZ4Y0Z6OE9SZjBpRG1nLVhDM20yVFd2cjFQN1BTR2dzTURLdmdZSThrbHFNWTBCeGJfZVY3VkJ4OXlRWWpSZw?oc=5" target="_blank" rel="noopener">공무원 상시 AI 학습장</a>을, 의성군은 <a href="https://news.google.com/rss/articles/CBMiaEFVX3lxTE5ZcUJxejVHRVpSdXFqdzhmTnRXc3d3ajB6a0ZSUVVqdjRXbXIxb3RxbngwSjlTUG9qUGZ4dHAtempQbmJEanlmMGh6c0hQTTlJeklIS2NSYU1ZeFhneWhERjhQdHZjV1dY?oc=5" target="_blank" rel="noopener">관리자 대상 AI 리더십 교육</a>을 열었고, 거제에서는 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTFBTTjdUWDNuTFJVRlFISUNWdHpwUEhYaUhlalhtS0pRSE9scHZEemR0ZEE3eTlPbU1EUGZVNzd0SkRfNUNyWDRFM0hfNWZCMHJBV3pyU1hCaWdVeWhKNFE5dkd6Vzh3aEV6b3BF?oc=5" target="_blank" rel="noopener">중장년 AI 교육 4주 과정</a>이 마무리됐습니다. 미국에서는 <a href="https://news.google.com/rss/articles/CBMiekFVX3lxTFBKMHIzOEJyN1MxVjAtWjFMTUZnSk1tRl9WT0YtQzNGMzJTaW1UVHBmUzNfaDNTNUE3c3lfU21fMkJFaVdyNzVKazBtekpISlJSclRXZ3dYZkZzd0VmcDM4Q0U2TUoxRXp5N3RZcXcyRGdlSHFCZEhCRk9n?oc=5" target="_blank" rel="noopener">공공도서관이 비판적 AI 리터러시의 거점</a>으로 주목받고 있습니다.</p>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 63건을 여덟 가지 주제로 나누어 보았습니다.</p>
      <svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">12</text>
<text class="lb" x="140" y="59" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="45" width="394.2" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="552.2" y="59">11</text>
<text class="lb" x="140" y="89" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="75" width="358.3" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="516.3" y="89">10</text>
<text class="lb" x="140" y="119" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="105" width="286.7" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="444.7" y="119">8</text>
<text class="lb" x="140" y="149" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="135" width="286.7" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="444.7" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="165" width="215.0" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="373.0" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">격차·형평</text>
<rect x="150" y="195" width="179.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="337.2" y="209">5</text>
<text class="lb" x="140" y="239" text-anchor="end">안전·개인정보</text>
<rect x="150" y="225" width="107.5" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="265.5" y="239">3</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>사고력·정서·의존 경고</strong>였습니다. 지난주에는 리터러시 제도화가 가장 많았는데, 이번 주에는 그 자리를 “무엇을 지킬 것인가”라는 질문이 차지했습니다. <strong>정책·가이드라인</strong>과 <strong>현장·체험·진로</strong>가 뒤를 이었고, 지난주 2건이던 <strong>격차·형평</strong>은 5건으로 늘었습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>AI를 들이는 속도보다, AI 없이도 설 수 있는 사람을 기르는 일이 더 급해졌습니다.</strong></p>
      <p>이번 주 경향신문의 기획 기사 제목이 오래 남았습니다. <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE5BYWRrbmZwVTVRMXdyR0N3djl5TXZCbUh5T241eG5WcGtNTUVFTVlJX21CR3dBV1Zrdk5XMmRIWG5NYTc2TlFGc1AwZGZBQXByUU96ZHJZWFNXQVhlTmRz0gFfQVVfeXFMTkFhZGtuZnBVNVExd3JHQ3d2OXlNdkJtSHlPbjV4blZwa01NRUVNWUlfbUJHd0FXVmt2TlcyZEhYbk1hNzZOUUZzUDBkZkFBcHJRT3pkcllYU1dBWGVOZHM?oc=5" target="_blank" rel="noopener">“학생은 데이터가 아니고 교사는 관리자가 아니다”</a>. 가드레일도, 큰 투자도 필요합니다. 그러나 아이가 AI의 반론 앞에서 제 생각을 지킬 수 있는지는, 결국 곁에 있는 어른이 함께 묻고 기다려 주는 데서 갈립니다.</p>
      <p>이번 주 화요일, 티움은 용인 기흥의 북카페에서 첫 <a href="news.html#news-aischool-1-review">AI 수다방</a>을 열었습니다. 강의를 듣기만 하는 자리가 아니라, 옆에 앉아 같이 만들어 보는 자리였습니다. 이번 주 뉴스를 다시 읽으며, 그 두 시간이 작지만 맞는 방향이었다고 생각했습니다. 격차는 큰 예산만으로 좁혀지지 않습니다. 한 사람 옆에 앉는 일로도 좁혀집니다.</p>
      <p>추석 연휴를 맞아 한 칼럼은 <a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE1uZ2w3cHdlMVIxYlBhTHI4VE5DOWFnMWZaQV9IY3lxS0FseE1UUmtWWXVSU1ViMkplRE1OOVgxOFlZYUN4eDRPdFFpbk42QQ?oc=5" target="_blank" rel="noopener">‘AI 약자’를 위한 새로운 결의</a>가 필요하다고 썼습니다. 가족이 모이는 이번 연휴에, 부모님과 아이 곁에 앉아 AI를 한 번 같이 써 보시기를 권합니다. 무엇을 물었고 무엇을 믿었는지 이야기를 나누는 것만으로도 좋은 공부가 됩니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMigwFBVV95cUxPTkxRZ29NQ3JRVzgxVEdZaTFjOUpQc29PazJiM1QteHNIVU51RE9nZ3k2ejN0eVFyZ0ZnLUdabWdxUG80OGlTRnotTGNOWmN2NHFJRjkzRmVQSDBqZFBnZHI3VE14X2F3RXI5QWFtdGpSVGJpbHBaZnVjRzcyd2Q3U1VVQQ?oc=5" target="_blank" rel="noopener">배충식 KAIST 총장 "AI 못 쓰는 수업 내년 시작…논문 없이 박사 받는 제도도 추진"</a> <span style="color:#718096;font-size:.86em;">· 조선일보 · 9/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMijwFBVV95cUxOV1V0NVk3R2FQYlVySkRkWDVLQVZ0WEE1UDdiZHpkQmhSa2F0UlhSdmE1RGlibXdDaDdmUTFLbGJPR3FpdXR4Y1podTVzbmFhVFRwdnVwUHA4cHZGMGR5cE5QZUNxYzBacVhKaWJoNU83VTJ6YVB3ZkxVQUM4bzFsZG1IeWp5XzlDYnJfMGQ5dw?oc=5" target="_blank" rel="noopener">[WSJ 오피니언] 학생들에게 AI와 '함께', AI '없이', AI에 '대해' 생각하는 법을 가르쳐라</a> <span style="color:#718096;font-size:.86em;">· WSJ · 9/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMidEFVX3lxTE95aDJUbFR4Z2FMbE44M0F5bVBwUFBJaVg2S3Q3ZTViTVdTbTUtMklGSGl0Ulh3Ykxhd1Z6V0d4aHg1cUJrbXlhUE5FX2NtSmE5V2RTLXJvdnNFdDBOWUxXb05KckREUmFZZmIydUt2U1Y5aWY00gF0QVVfeXFMT3loMlRsVHhnYUxsTjgzQXltUHBQUElpWDZLdDdlNWJNV1NtNS0ySUZIaXRSWHdiTGF3VnpXR3hoeDVxQmtteWFQTkVfY21KYTlXZFMtcm92c0V0ME5ZTFdvTkpyRERSYVlmYjJ1S3ZTVjlpZjQ?oc=5" target="_blank" rel="noopener">AI 반론에 3명 중 1명 판단 바꿨다… 日고베대 실험</a> <span style="color:#718096;font-size:.86em;">· IT조선 · 9/25</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMifkFVX3lxTFBTV1lKdFZjYzdNY3pPNmQ1SUtUcnpyenE2R0lLVUo0ODR0Q0R2RGdYMFBBcXRZQnVtREhnSVpaWU5pVnVqMnRfMFhWN09lODBkSlN0ZXN4ak9TM0pfYlBEVUhuMjdSeEdZNW5JVVFGNkt1Q0hsNkRxZnlmWWNfdw?oc=5" target="_blank" rel="noopener">영국 청년 절반, AI를 인간보다 더 신뢰한다는 조사 결과</a> <span style="color:#718096;font-size:.86em;">· Yahoo News New Zealand · 9/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMihwJBVV95cUxNWHJCYmJnWUJtV2JhV0tCaGlsbE40QmlfWmlOZHBrN2N1ZXdzS1N1bkpaQ2F3eXFLWGdRU0V2a21yVHJDckxJNjdaMEZXdm1WVFBjeVBKWEF6dURHNDEwVjhqbkRBOEZZT0VPWjFEN0tNS202ajRBLWd6UWxnVWRfakcwcm5BUEZ0ZHBlZzE5SEljcDY3bnFkVUs5MkRYOWVHMzkzQVRsQ09WY0tSbWRzM0VZX0lHS3V3OGpjX251N0huSTJkdDhLbkZ6Q3FmVFdQYjFYSThOSzl0Z1o5OVYwZi11Tmk0RFkzQ0k0cnNxV3hLemQxYWh6UGw0QV9JN1VSYWttOTJYc9IBhwJBVV95cUxNWHJCYmJnWUJtV2JhV0tCaGlsbE40QmlfWmlOZHBrN2N1ZXdzS1N1bkpaQ2F3eXFLWGdRU0V2a21yVHJDckxJNjdaMEZXdm1WVFBjeVBKWEF6dURHNDEwVjhqbkRBOEZZT0VPWjFEN0tNS202ajRBLWd6UWxnVWRfakcwcm5BUEZ0ZHBlZzE5SEljcDY3bnFkVUs5MkRYOWVHMzkzQVRsQ09WY0tSbWRzM0VZX0lHS3V3OGpjX251N0huSTJkdDhLbkZ6Q3FmVFdQYjFYSThOSzl0Z1o5OVYwZi11Tmk0RFkzQ0k0cnNxV3hLemQxYWh6UGw0QV9JN1VSYWttOTJYcw?oc=5" target="_blank" rel="noopener">플로리다, 내년 7월까지 유치원~12학년 학교에 AI 가드레일 의무화</a> <span style="color:#718096;font-size:.86em;">· The Miami Times · 9/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMipgFBVV95cUxPQ29KeE1ERWlqblN6M2ZLTXRrMTByMmhxVVZsMXRyb3ozd1Q2cHhnNDFmOVc2QXEyNFgzSUFwMTBycXBublk4UW0zSnlDOGpNbGxHQUNSSHVHWmUzNW42ekhmV1BOZmZEeTEzeDFKRE01YlBmeDRMQW83Q1VYUmRpcEJPZW1zOG9oY0hpNEFfOVhMM3hxVld0X0IydGFsdzZsS08wN1Fn?oc=5" target="_blank" rel="noopener">교육 분야 AI·디지털 전환 거버넌스를 위한 '나침반(Compass)' 발표</a> <span style="color:#718096;font-size:.86em;">· coe.int · 9/25</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMifEFVX3lxTFBMaTVQeGNXbEFvU1lZWDdZLVZVTFNKY0tSQjZVb0dUSndZRk9CbzZwZlZFSEJYT3ZjXzYyMnA0Mm1DdGQ0SWxGVW96UnRFUHFWZ1ZIOS0wc0dwREFBbmJ3YUdjbEJIbXBfMkZGaXM2QXd1UTFOZ3dGMmlGMUc?oc=5" target="_blank" rel="noopener">주정부는 학교에 AI 사용을 권장하지만, 부정행위 대책은 교사 몫</a> <span style="color:#718096;font-size:.86em;">· AOL.com · 9/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxQYmJBdW5jRU8wMWZCVjA4UFd6SE96S09tMklYaHZtSGZFNFkwWGF1NnhKRk5Wb1k1UHNOOC15ZEo1aW9Xd2ZmcHZkN1hEWWVGNTQwQ3V0cy1qbGIzTFZsMEptSWxfRVdHRGFTbm1ScVRQTXN0N1pmQVBEMElicWNENG5rSkx1XzZ4OXhwaWlIN0gtcVlMenp5X0JIWnA?oc=5" target="_blank" rel="noopener">교육자료 된 AI 교과서, 활용 학교는 5%뿐</a> <span style="color:#718096;font-size:.86em;">· EBS · 9/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMimgFBVV95cUxNRkt5czRKUVZOQ1lieGxaTkwxOGY3c3dMRm5pRUFVR2ZkMkl5bE1ON0NpUW94bVZlUFlnZ3hDN2g5aUo0TUNSWGlKd0wtWjZYeDJsT3RlOUdGU0F4X2RJOTQ5Y2lZU1Z3M1ZDMTBhY0ZBaHV6cElJR2NFS1BDNWxwbEFWSE9nNmNLOHdEWnlPT0ZuaDN0dHlPSGJn?oc=5" target="_blank" rel="noopener">게이츠재단, 학교 AI에 4억 달러 투자…교사들은 경고</a> <span style="color:#718096;font-size:.86em;">· Fortune · 9/21</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9YanJBMUE4R0s2Q1dFbmxsQ21NS19MYjFhakE0WXkyTnBoQTU0Q2FJdUsxOEd0QVNRWjd1UG5wellKcEhWRGQ3TzA5N1BUaGRqSFNSaDZTY1hlTVFQWTJla1BfUjlGb00?oc=5" target="_blank" rel="noopener">구글, 전 세계 80개국에 AI 무료 교육 10만 개 푼다…유엔과 글로벌 인재 양성</a> <span style="color:#718096;font-size:.86em;">· 인공지능신문 · 9/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE9xQ0hGZ1ZrcmpRRTBWSE5jd3Rfdk5WRkwteGFia25Pd1EwM1M5cXVtWUdQZnlZSG5hR1lUYUgzeHZCVHNOanNnRGFySWdIQQ?oc=5" target="_blank" rel="noopener">[창간기획]미래세대 AI 생존법은 '교육'…73% “개인 간 격차 커질 것”</a> <span style="color:#718096;font-size:.86em;">· 전자신문 · 9/23</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMigwFBVV95cUxNTG5RQ3pSQWJMM0l1czh6dXo0NlFmWWtkOE9WZUx3c3dSQng3U28xNGdPY09iWlRfWUp4YU1vcDFKNHlEWHBoc1UyRV8yUXlSNnZCWHpjcFB6UjJNemdJRG9SU1h4N29qcWtVUng4UW9aeGJ2dUlPd0h4Unh5ZmYtQktlcw?oc=5" target="_blank" rel="noopener">다음 AI격차는 '배움'과 '소득' 사이의 거리에서 발생</a> <span style="color:#718096;font-size:.86em;">· World Economic Forum · 9/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE5BYWRrbmZwVTVRMXdyR0N3djl5TXZCbUh5T241eG5WcGtNTUVFTVlJX21CR3dBV1Zrdk5XMmRIWG5NYTc2TlFGc1AwZGZBQXByUU96ZHJZWFNXQVhlTmRz0gFfQVVfeXFMTkFhZGtuZnBVNVExd3JHQ3d2OXlNdkJtSHlPbjV4blZwa01NRUVNWUlfbUJHd0FXVmt2TlcyZEhYbk1hNzZOUUZzUDBkZkFBcHJRT3pkcllYU1dBWGVOZHM?oc=5" target="_blank" rel="noopener">[AI 시대 한국 사회를 다시 설계하자] '혁신'이란 이름의 수업…학생은 데이터가 아니고 교사는 관리자가 아니다</a> <span style="color:#718096;font-size:.86em;">· 경향신문 · 9/24</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiTkFVX3lxTE1uZ2w3cHdlMVIxYlBhTHI4VE5DOWFnMWZaQV9IY3lxS0FseE1UUmtWWXVSU1ViMkplRE1OOVgxOFlZYUN4eDRPdFFpbk42QQ?oc=5" target="_blank" rel="noopener">[김장현의 테크와 사람] 추석명절, AI 약자를 위한 새로운 결의가 필요하다</a> <span style="color:#718096;font-size:.86em;">· 전자신문 · 9/25</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

  {
    id:      'wk-2026-38',
    issue:   1,
    period:  '2026-09-14/2026-09-18',
    label:   '2026년 9월 14일 – 18일',
    title:   '제1호 — 규칙은 정부가, 배움은 동네에서',
    summary: '이번 주 국내외 AI·교육 뉴스 70건. 규칙이 만들어지고 리터러시가 자격이 되는 사이, "생각하는 힘은 누가 지키나"라는 질문이 커졌습니다.',
    color:   '#1B4F8A',
    content: `
      <p style="color:#718096;font-size:.9rem;margin-bottom:24px;">2026년 9월 14일 – 18일 · 티움 위클리 제1호</p>

      <p>사랑하는 티움 후원자 여러분, 그리고 티움을 찾아 주신 방문자 여러분, 안녕하세요.</p>
      <p>티움 사무국장 최주안입니다. 저는 매일 아침 국내외 AI·교육 뉴스를 추려 받아 봅니다. 그동안은 사무국 안에서만 나누던 것인데, 한 주치를 모아 놓고 보니 혼자 보기 아까운 흐름이 보였습니다. 그래서 오늘부터 매주, 한 주의 뉴스를 한 자리에 모으고 제 생각을 한 줄 보태어 이 자리에서 나누려 합니다. 첫 호입니다.</p>

      <h3>📊 이번 주 한눈에</h3>
      <p>닷새 동안 <strong>70건</strong>의 기사를 읽었습니다. 국내 36건, 해외 34건입니다.</p>
      <svg viewBox="0 0 640 224" width="100%" role="img" aria-label="이번 주 일별 국내·해외 기사 수" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.nm{font-size:12px;fill:#fff;font-weight:700}.lg{font-size:12px;fill:#4a5568}</style>
<text class="lb" x="68" y="35" text-anchor="end">9/14(월)</text>
<rect x="78" y="20" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="35" text-anchor="middle">7</text>
<rect x="324.0" y="20" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="35" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="35">14건</text>
<text class="lb" x="68" y="69" text-anchor="end">9/15(화)</text>
<rect x="78" y="54" width="281.1" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="218.6" y="69" text-anchor="middle">8</text>
<rect x="359.1" y="54" width="210.9" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="464.6" y="69" text-anchor="middle">6</text>
<text class="lb" x="580.0" y="69">14건</text>
<text class="lb" x="68" y="103" text-anchor="end">9/16(수)</text>
<rect x="78" y="88" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="103" text-anchor="middle">7</text>
<rect x="324.0" y="88" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="103" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="103">14건</text>
<text class="lb" x="68" y="137" text-anchor="end">9/17(목)</text>
<rect x="78" y="122" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="137" text-anchor="middle">7</text>
<rect x="324.0" y="122" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="137" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="137">14건</text>
<text class="lb" x="68" y="171" text-anchor="end">9/18(금)</text>
<rect x="78" y="156" width="246.0" height="22" rx="4" fill="#1B4F8A"/>
<text class="nm" x="201.0" y="171" text-anchor="middle">7</text>
<rect x="324.0" y="156" width="246.0" height="22" rx="4" fill="#F5A623"/>
<text class="nm" x="447.0" y="171" text-anchor="middle">7</text>
<text class="lb" x="580.0" y="171">14건</text>
<rect x="78" y="196" width="12" height="12" rx="2" fill="#1B4F8A"/><text class="lg" x="96" y="206">국내</text>
<rect x="148" y="196" width="12" height="12" rx="2" fill="#F5A623"/><text class="lg" x="166" y="206">해외</text>
</svg>
      <p style="margin-top:18px;">하루에 한 줄씩, 그날의 흐름을 이렇게 적어 두었습니다.</p>
      <ul style="font-size:.95em;">
        <li><strong>월</strong> — AI 리터러시가 채용·교육과정·정책 전반의 표준 항목이 되는 가운데, 해외에서는 "무분별한 도입"에서 "신중한 재설계"로 흐름이 바뀌고 있다.</li>
        <li><strong>화</strong> — 국내는 AI 리터러시·디지털 교육 인프라 확산에 속도를 내는 반면, 해외 선진국은 "AI를 가르칠 준비가 되었는가"라는 근본 질문—정책 부재, 교수 저항, 격차 심화—에 부딪히고 있다.</li>
        <li><strong>수</strong> — AI가 학교와 일터 깊숙이 들어오면서, 국내외 모두 "AI를 어떻게 쓸 것인가"보다 "AI 의존으로 잃는 사고력을 어떻게 지킬 것인가"가 더 큰 화두로 떠오르고 있다.</li>
        <li><strong>목</strong> — 국내는 에듀테크 페어·리더십 포럼·평생학습관 강좌 등 "AI 리터러시 확산"의 현장이 이어지는 가운데, 해외는 플로리다발 AI 가이드라인 제정을 계기로 "규제 이후 어떻게 가르칠 것인가"라는 다음 단계 질문으로 넘어가고 있다.</li>
        <li><strong>금</strong> — 국내외 모두 "AI를 쓸까 말까"의 논쟁을 넘어, 학부모·성인·직군별 맞춤형 AI 리터러시 커리큘럼을 어떻게 설계하고 제도화할 것인가로 무게중심이 옮겨가고 있다.</li>
      </ul>

      <h3>🔍 이번 주 흐름 세 가지</h3>
      <ul>
        <li><strong>논쟁은 끝나고, 규칙이 만들어지고 있습니다</strong> — 미국 플로리다주가 <a href="https://news.google.com/rss/articles/CBMi4AFBVV95cUxPXzV2cmxkekcwdWhINmlJRG5MYjlFSG4xTENSOEstNUR0ckpnS2xhQ3R1VTlienFWTmtCSEtIdmgzSkVJUHNEVHZiMGdzdnBXRVBUM1F1Rnk5aU5JV1dwRkJxTWluWjk1eVpPOFowc2hDdmZGdFF3YXRQVHpBaEcxalJaQzZiUEdWQU9hVldtYzY4VjFlU3A4YjJDY0YtZk5GdzZqT0RoOXBoSHVSdDJVcW14ZWk5eDJPWjZ2YndMbEtRcVR2Y01Hcm9TYW1hTlZrUkRaR2psUEstS05aOHNRaQ?oc=5" target="_blank" rel="noopener">유치원부터 대학까지 AI 사용 가이드라인을 확정</a>했고, 뉴욕시는 <a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxPQVFUVERKNGMyTDlwWUQ2Z29SYldYc1pyRHZvZHNFXzhsRFVROWE2T05vZ3lfLUE3Nm5tYWtxbU9fZVhIMUNXWFZ0aktrTHBUNHlFQll2QW94ZGdBbWFUT0tUcElMT1NMb2VkNDM3NkN4ZGYtb3E0eThhVHhsbkZkZEJLM2RSM2d1M3piNThHQWp4QzRDZjJfdl9qM0nSAaIBQVVfeXFMTl9KZ3YzOW9vdV9PcWhjTmV6bDZxTjZZYmRtZmNKdXRaenlXbEhETXZrRXVPdFJFZFNlcUM3WTZwRl9KS3VMWndXZS04NW53Vy1rUlFiWlkyRThhamNiVEg5bEdrOFBGYXFpelNnRUtLN2hLUWxxZjZoekhueHRjLUJ4aVJrNEFqSWtDUnNTVDlJSkxXM043R1lDbFdBME13ZHJ3?oc=5" target="_blank" rel="noopener">중학교까지 AI 사용을 금지</a>했습니다. 캘리포니아는 <a href="https://news.google.com/rss/articles/CBMivgFBVV95cUxOTnhTSng3aWl5Y2dwUWVCRFl3MFFCel9UQWFlNmFObHBNeklrYmdKbHgxaXpwX2VxckJvVHZTNjVaUXp4S1FEb0RxNGxXT1VQcElYSWE4ZXdkVTFyUzA4SFB2MEFtbzFQcFhtRXI4aVFxNEVuQ1FGZ0tnaHdxdEIyb1hSOWtTUnlldmhacWFGbWFlUXlXXzdNQXF2ZE9YTnB5a1NzWUJScXliU1VUcE5fanFpa3puaF9PSDN1VTd3?oc=5" target="_blank" rel="noopener">아동을 AI 챗봇 위험에서 보호하는 법</a>을 통과시켰고, 마이크로소프트는 <a href="https://news.google.com/rss/articles/CBMisgFBVV95cUxOSGwxMUEzTUpkZ2l6MzFBd1BCdldEMXhUVTM1cXpEQW55VE43bmVGNDhtT3llSVY5RkdXQ3JoNXpjMl9JalhlWmR6R1k0c21zdzh4eUJqWUg3LVc1QWpGM3p0RWpVd2poemdSek15NE15dm1BYjUtSFNuN1JTdjltYjZ1S2x5NVpLaUVxM2JhTTBqOWZfREM2b0t5U1VuVmpTajRLSndFWWV0Q0hSTXk1YTRR?oc=5" target="_blank" rel="noopener">학교용 AI 안전 규정</a>에 합의했습니다. 국내에서도 <a href="https://news.google.com/rss/articles/CBMiSkFVX3lxTFBkRzRrOHdfQUFsSEd4aFRaRVY3VzIyQ3F0OVFSSVhFUFlQaUpLS0EwWGpWZnVURnBZeGo0ZEJuVXJKaEpJTWVKY2ZB?oc=5" target="_blank" rel="noopener">에듀테크 거버넌스</a>가 정책 세미나의 화두였습니다.<br/><br/>그런데 같은 주에 나온 두 조사가 마음에 걸립니다. <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE01cElOY1NWc1l2VkR3anlONkxHajQzRVYwR1ZZbU9Ra0ZPZGdXSTduR2xvQlYta0pWMmo4WkcxbVNLOVk2TVVUOXo3SG56SkJSaWR3UFdhSTJnU3BEeG8xcUxOUU80MzgzTE9tSw?oc=5" target="_blank" rel="noopener">교사 100명 중 6명만이 "우리 학교의 AI 정책이 명확하다"고 답했고</a>, 학부모 단체들은 <a href="https://news.google.com/rss/articles/CBMiqwFBVV95cUxOZ3phZHJLaS11WnpaTHFvWnBLUWw0UXBBU2FCN2I1R3JoZ0tZWmNuS3FLSzJTcF80YkN2MzZ5ZWRKbjFFSXI0THF1b043LVNHaTRZRmI2c3pGVGh0a0s5eHRXM3VZZldnTWU2QlpfOVl6MFdmb3BVa3BxU2o2RWMwM1FadGptMmtOSzRwVzVkZktVTFlNZ29YRWNYQ2RtdUF6b0I0R2hHcnp3eWc?oc=5" target="_blank" rel="noopener">"금지만으로는 아무것도 해결되지 않는다"</a>고 경고했습니다. 규칙을 만드는 일과 가르치는 일은 다른 일입니다.<br/><br/></li>
        <li><strong>AI 리터러시가 '자격'이 되고 있습니다</strong> — 공기업이 <a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE9BcEpBRmhBSm5NWW8xMlhkWENlZDJCT0lxcDk3VG5qbjBVbFNaNklMU1lYTXZYVzY2alhzbGoxMEFXekltTzI3NjQ1R05INFp6dmFtOWt4SUhCWlhyVTZsTmxKbWpEekVrNlc5ajhEdW4?oc=5" target="_blank" rel="noopener">신입 채용에 AI 리터러시 평가를 도입</a>했고, 뉴욕주립대와 데이턴대는 <a href="https://news.google.com/rss/articles/CBMitwFBVV95cUxQc0V6cFBKRWVXTkRYS2hsRFZzSEEzejVOTGtmb1NPZkZJRW9sMTVNT1IyVy1kQ2ZoanN0Vl81X2NubncxOUJ0SkpXVlNrS29uZkpBTDJsSWYxbmR1eEFueXRZZGZLOFQ2SDRTdFh2Tno3LXhLdUJsV2NvZDdzR1hPYXVKbHRVREhOQ1JyUEFrNkZyVXdOdUFCSUtHLWxvV3RvTXlmZFVSNFZ6WkxKNF9SUzJSdnFERHPSAcsBQVVfeXFMTmdOTGlqQ3B6Um5xWWdvakF6ZDBEZEt5dDFBenFDNGFQcVJXeFo5U3VPWUE4cklBNU5NT3VQbk9DbmE3X2dKbllfaFVuOFFxVkdKUmN3UVVvaEFNeldoT3lOSm1xQjdwd2RzNzk4aU5MZXlvYTJjeHpPZmVPN1lMYl9MeFI2VkVGU0wza3BLSWx1SElROVBJYXhTd3VPam9oMFEtQXUzMWxUYUF5XzhRYzc0eDJxTng5WEpoT2N5X2d1X29aU1pwcjhfUTA?oc=5" target="_blank" rel="noopener">신입생 전원에게 AI 과목을 필수</a>로 정했습니다. 강릉시 평생학습관은 <a href="https://news.google.com/rss/articles/CBMibkFVX3lxTE11bTNNeldEQlgzZThLUV93ckoxU2RESE00RTZPaWNsNWNkTUFqUDV1SzNXRXExaFhiUDU4R2hyTmtQbFFSOUk4VVNSeDJRTDNiWUpveVdELVQwTXZBVllOeTQ2V082eVhSRGtOc1NB?oc=5" target="_blank" rel="noopener">AI 리터러시 강좌를 신설</a>했고, 경주시는 <a href="https://news.google.com/rss/articles/CBMib0FVX3lxTFB1UEo3UktyS1ZpYVZiS2tJYmxIZ3Y4bVR4bUE5ejRvOFFNOHEwOHdhanlzMEYyRnN5TmZiYW1vNU5RcEVTYmtuT2x0QmlaMndqQXE4OV9ELTRoTjNNMW84UnpKdnp4cXlUb2tDMVg2WQ?oc=5" target="_blank" rel="noopener">단기 강좌를 상설 시민 AI 학교로</a> 바꿨습니다. 기업 쪽은 더 빠릅니다. 한 교육 기업은 <a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE1Icmx2NU9lRHJ0MGZSazFBQUxjYnhxeTFIZWRIU05xVWZMaEZZUkFZb1EyVk5naVdQeUk2R05NRDVqSk92dzcyWHdBSUMwbEViWjhiV1VZclhnNkRMRXJUbGVqOHg2V0N4UEE?oc=5" target="_blank" rel="noopener">국내 10대 그룹 중 9곳에 AI 교육을 제공</a>하며 계약이 220% 늘었고, 요양보호사 100명이 <a href="https://news.google.com/rss/articles/CBMiWkFVX3lxTFBFeG1zQkxXVXZwUTNBRHJIUXZRY3kwbG5aOUpLdGlqM2ZEVzJ1Z1pldERCcHdMX3dMczB5TnBEZkxiZ0JSMjRCUDY1cFB2SkczbWpPU2xjMkl5QQ?oc=5" target="_blank" rel="noopener">AI 활용법 교육</a>을 받았습니다.<br/><br/>학생과 직장인, 신중년과 요양 현장까지. 이제 AI를 배우는 일은 특정 세대의 일이 아닙니다.<br/><br/></li>
        <li><strong>그래서 더 커진 질문, "생각하는 힘은 누가 지키나"</strong> — MIT는 AI에 과제를 맡기며 스스로 사고하기를 포기하는 대학생들의 <a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTFBpaE1zb3RWLXZLb2hpSXVxWEVySXAzSEdSTGZGOEFTanV2c0NkaWpxZEtBOXBYX2ZoaW42cmVobk5kcUhyV3RqVWloclhZNGd4cVVUTE85OWJDSGtPQ2dmRNIBYEFVX3lxTFBpaE1zb3RWLXZLb2hpSXVxWEVySXAzSEdSTGZGOEFTanV2c0NkaWpxZEtBOXBYX2ZoaW42cmVobk5kcUhyV3RqVWloclhZNGd4cVVUTE85OWJDSGtPQ2dmRA?oc=5" target="_blank" rel="noopener">'인지적 항복'</a>을 경고했습니다. OECD 조사에서는 <a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxOci1Rb2czVENhNS1hb3UtWlRSVGFMbkNjbm00R3N1UU5LdVlMLTNHN3dCR1ZBaWdDOEFLa0hXYVlNTFhsOFkwRUNoUzJzQjF4ZmZFRXR1VWZuWmJncFcyS2J5SjhBTXNVc012T0VLTUtNOHZHWWZEMW0wYzB4S0JRa3FrVDlsYTNTeFg0ZERpODd0VWZv?oc=5" target="_blank" rel="noopener">AI를 과하게 쓴 학생의 성적은 떨어졌지만, 적정하게 쓴 학생은 안 쓴 학생과 비슷</a>했습니다. 보스턴대는 영문학 전공자에게 <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxPRTdyU2NmdFg2TEE4dTBlVnFoMWczT1JDbXNoOTFZTWpxWTgwbjk5SnMyaHVFSWVUbC1qQzdrRXFiUS11Sy1mQzZ4S0VzcDc4U2dRU1N6YkczOFdoeWpsQXd1R0g3WnVKQjBjNlViZTJmYklRVHh0TjNEcjg0M1hHdFlUMlZ1Yl9fQlBOLUR6SFpyZ1JLQzZnUnNNUnM5NENS?oc=5" target="_blank" rel="noopener">'AI 없이 글쓰기' 요건</a>을 새로 두었고, 국내 전문가들은 <a href="https://news.google.com/rss/articles/CBMiVkFVX3lxTE1hYVdWZ0dPWm9aVjFZWGVzWk10UkhZZTQzZVNYdVNkdUZ2RzFrdXF0ZHE4TnplN1ZKMGtINjFiaEZ5TWpYRk1xVHJ4NWFzSTVnY0hRaXhB?oc=5" target="_blank" rel="noopener">청소년에게 AI도 하나의 미디어이므로 비판적으로 읽는 법을 가르쳐야 한다</a>고 했습니다.<br/><br/><a href="https://news.google.com/rss/articles/CBMickFVX3lxTE9xRzFvdnJ0N215NUZRR2o3Q2JkUDIzTTlPZlNsTlVWRjZubnE0NWRvUU5Gd2EtcnJ4YUJqdU1aUkRXTHRWdU8wYU5aa0Y0SDFwaTN6R3BRQ0h0dFQzcFh2YjBOaFpmVE1pZGZ4TFg3RkFfQQ?oc=5" target="_blank" rel="noopener">하버드 교수 60%가 "AI가 수업에 해롭다"</a>고 답했고, <a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxQdzRsdjhuamhTTmJVU3JmZWVfYjZfWWR1Y09fZ0NfT0kzd09KajhZWlo5QnVoSkRiTGZDbUhKdlU0TWZMZ3JIX25obDZ6MWUwNlRCVEpfUmVZVDZwZWtYNmVXT0NCNG83QWxlTC1VT3h6RmNqYktyellUN1dJREtyRlF2OFp0LXJsdlZoc2I4Zmhya3Zud0NvOEhXTWNZSHU5?oc=5" target="_blank" rel="noopener">미국인 대다수는 학교의 AI가 득보다 실이 크다</a>고 봅니다. 기술이 빨라질수록, 불안도 같이 자랍니다.</li>
      </ul>

      <p>한 가지 더 눈에 띈 것은 <strong>교사와 리더의 자리</strong>입니다. <a href="https://news.google.com/rss/articles/CBMiX0FVX3lxTE9Tc1pFMUZTbER6WmVMV09CcHRUZzJaeUQwRjB1cGhSMXJHR3dOWmI0WjExQ3FjLW5aS0htZmpIVWlTME5selNJTndZemw5N2tCeE42V25mWFBPbnR0dnNv?oc=5" target="_blank" rel="noopener">서·논술형 AI 채점은 교사의 판단을 보조해야</a> 한다는 지적, <a href="https://news.google.com/rss/articles/CBMiSkFVX3lxTFBSUFpZclp3NFNqOVI0N1ozVFhKUkFsSXYwZEFWeGdOUnloR21UYjc4cHVQa2Z0VUF1SUNPZ0s1Q0JDZkVzcFI2VjZB?oc=5" target="_blank" rel="noopener">교사는 지식 전달자에서 판단·설계자로</a> 바뀌고 있다는 중국의 방향, 그리고 <a href="https://news.google.com/rss/articles/CBMia0FVX3lxTE0wSkFuQmxQcDl5Z0RSUzl4NmZxV25oa3N3eDFPUGFZbk9RNWt5bmpTaU03d0pPd3AzYVZvQ0JKcjRhZUVJOWs5a1ViM0dmWDF2UjF5b25EQWc1YW5EUTd4aDFubVBSbHBfb0dN0gFuQVVfeXFMT05UOUwzZWFJWlNFY2NRWmw2aHJ2OGlheDBEbmtsME5fUHJqLVNMVEJqX0xwSW9KNEx1X0RUXzlzZzJ1MWtpWmhrS2hSRmlvNUNtc0ljLW95N0dEWDRUMkZ2U1pPVkR0U1BPNVRTLUE?oc=5" target="_blank" rel="noopener">"AI가 일하는 시대, 리더의 경쟁력은 신뢰"</a>라는 포럼의 결론이 한 주 안에 함께 나왔습니다.</p>

      <h3>📊 주제별로 나누어 보면</h3>
      <p>사무국이 70건을 여덟 가지 주제로 나누어 보았습니다.</p>
      <svg viewBox="0 0 640 260" width="100%" role="img" aria-label="이번 주 기사 주제별 분포" xmlns="http://www.w3.org/2000/svg" style="font-family:inherit;max-width:640px;display:block;">
<style>.lb{font-size:13px;fill:#4a5568}.ct{font-size:13px;fill:#1a1a2e;font-weight:700}</style>
<text class="lb" x="140" y="29" text-anchor="end">리터러시 제도화</text>
<rect x="150" y="15" width="430.0" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="588.0" y="29">17</text>
<text class="lb" x="140" y="59" text-anchor="end">사고력·정서·의존 경고</text>
<rect x="150" y="45" width="303.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="461.5" y="59">12</text>
<text class="lb" x="140" y="89" text-anchor="end">정책·가이드라인</text>
<rect x="150" y="75" width="303.5" height="20" rx="4" fill="#1B4F8A"/>
<text class="ct" x="461.5" y="89">12</text>
<text class="lb" x="140" y="119" text-anchor="end">교사·리더의 역할</text>
<rect x="150" y="105" width="227.6" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="385.6" y="119">9</text>
<text class="lb" x="140" y="149" text-anchor="end">기업·직장 AI교육</text>
<rect x="150" y="135" width="202.4" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="360.4" y="149">8</text>
<text class="lb" x="140" y="179" text-anchor="end">현장·체험·진로</text>
<rect x="150" y="165" width="151.8" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="309.8" y="179">6</text>
<text class="lb" x="140" y="209" text-anchor="end">안전·개인정보</text>
<rect x="150" y="195" width="101.2" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="259.2" y="209">4</text>
<text class="lb" x="140" y="239" text-anchor="end">격차·형평</text>
<rect x="150" y="225" width="50.6" height="20" rx="4" fill="#7a9cc6"/>
<text class="ct" x="208.6" y="239">2</text>
</svg>
      <p style="margin-top:14px;">가장 많은 것은 <strong>리터러시 제도화</strong>였고, 그 바로 뒤에 <strong>사고력·정서에 대한 경고</strong>와 <strong>정책·가이드라인</strong>이 나란히 섰습니다. 넓히는 힘과 지키는 힘이 같은 속도로 커진 한 주였습니다.</p>

      <h3>💬 사무국장의 생각</h3>
      <p>세 흐름을 한 줄로 잇는다면 이렇습니다. <strong>"AI를 쓸 것인가"는 이미 지나간 질문이고, 이제 남은 질문은 "누가, 무엇을 지키면서, 배우게 할 것인가"입니다.</strong></p>
      <p>플로리다 교육위원회는 가이드라인을 통과시키며 <a href="https://news.google.com/rss/articles/CBMi3AFBVV95cUxPMXZiNE9hakQ3YnMzb01LYjJnQXZnUWp2U05nOV9LWkVIWDlvTVp1QWM1LTdvbmNrMXg4a3V0cUF0S09hZ2pDTWFwbkdNXzB5cEVWeXVCUFI0b3drTDROVzZOTHFsZXhuZUVMOHc2QlhkaEwwSVVnRDcwNXhVVXU3b2VUWEh3S0N0b2pfNWo4SzdlQ2dXM1I1X0RIMW8wWHJCMXdOOW9jck05ZlU3MWhpVklJOXFJQlk3dWMwUmhsUmlsMmNzbnBZMmpDSnY5V2xaZVp3UlV5ZFBMZzRn?oc=5" target="_blank" rel="noopener">"아이들의 유년기를 챗봇에 아웃소싱하지 않겠다"</a>고 했습니다. 저는 이 말이 이번 주에 읽은 문장 가운데 가장 오래 남았습니다. 규칙은 정부가 만듭니다. 그러나 아이 곁에 앉아 같이 써 보고 같이 생각하는 일은 결국 동네에서, 가정에서 일어납니다.</p>
      <p>제주교육청이 <a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE1nWkpiTnFJaFE0UDl2ZEt4VFN4bmc2NENCN3BFc0xPbkZ1T216NGt5R2FFYWhKOHVxME1zWkVaRGlQa29JZFpjemZFY09iMGN3eEwwcDd3QnhScWpKU3hBSWFiemJULXRrTVZJb9IBcEFVX3lxTE4xNUJTdnVJbFlNeXBDSzI0bjI2c2x6bXFUeWNQR3FVaVE4bHhtOHNSeUV4dVBVVmhsaDdPVm84R09OQmc3SjF5Q0VKcHZNX1J1Q2pNanFHd0FncU5lWVRZTDZSSE5uU2ZTNDNpYnNXNzc?oc=5" target="_blank" rel="noopener">고등학생 학부모를 대상으로 생성형 AI 실습 중심의 진로교육</a>을 연 것도 그래서 반가웠습니다. 다음 주 화요일 티움이 용인 기흥구에서 여는 <a href="news.html#news-aischool-1">AI 수다방</a>이 붙잡고 있는 문제의식과 같습니다. 자녀를 돕고 싶다면, 부모가 먼저 알아야 합니다.</p>
      <p>이번 주의 어느 칼럼은 <a href="https://news.google.com/rss/articles/CBMiigFBVV95cUxPZWIzdE4zdndtOXdjazRTcWtaZFRPcGxkN0YwYzRKcldkSFcwVDgyUWVQMlNTZk9WTlh1NTBDU3lMVlp1T2FPQXpvV0ZqMmt0ZDZKdk5BT0RkRDN1MXE4Wmx6SXdCc09ObVlFWWl6ay14bkdQMUx5Y1g1Q2FUakwzRjVFc2J1cnlramc?oc=5" target="_blank" rel="noopener">"AI는 정답을 잘 가르쳐도 아이 마음은 읽지 못한다"</a>고 썼습니다. 티움이 AI 교육에 세계관과 인성을 함께 담아 온 이유가 바로 여기에 있습니다. 감사할 줄 아는 태도가 컴퓨팅 사고력과 디지털 자신감을 높였다는 <a href="research.html#papers">티움의 연구</a>도 같은 이야기를 합니다. 기술 앞에서 사람이 먼저입니다.</p>
      <p>다음 주에도 이 자리에서 뵙겠습니다.</p>

      <h3>📎 이번 주 출처</h3>
      <ul style="font-size:.92em;line-height:1.75;">
        <li><a href="https://news.google.com/rss/articles/CBMi4AFBVV95cUxPXzV2cmxkekcwdWhINmlJRG5MYjlFSG4xTENSOEstNUR0ckpnS2xhQ3R1VTlienFWTmtCSEtIdmgzSkVJUHNEVHZiMGdzdnBXRVBUM1F1Rnk5aU5JV1dwRkJxTWluWjk1eVpPOFowc2hDdmZGdFF3YXRQVHpBaEcxalJaQzZiUEdWQU9hVldtYzY4VjFlU3A4YjJDY0YtZk5GdzZqT0RoOXBoSHVSdDJVcW14ZWk5eDJPWjZ2YndMbEtRcVR2Y01Hcm9TYW1hTlZrUkRaR2psUEstS05aOHNRaQ?oc=5" target="_blank" rel="noopener">플로리다, 유치원부터 대학까지 AI 가이드라인 확정</a> <span style="color:#718096;font-size:.86em;">· IslanderNews.com · 9/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMinAFBVV95cUxPQVFUVERKNGMyTDlwWUQ2Z29SYldYc1pyRHZvZHNFXzhsRFVROWE2T05vZ3lfLUE3Nm5tYWtxbU9fZVhIMUNXWFZ0aktrTHBUNHlFQll2QW94ZGdBbWFUT0tUcElMT1NMb2VkNDM3NkN4ZGYtb3E0eThhVHhsbkZkZEJLM2RSM2d1M3piNThHQWp4QzRDZjJfdl9qM0nSAaIBQVVfeXFMTl9KZ3YzOW9vdV9PcWhjTmV6bDZxTjZZYmRtZmNKdXRaenlXbEhETXZrRXVPdFJFZFNlcUM3WTZwRl9KS3VMWndXZS04NW53Vy1rUlFiWlkyRThhamNiVEg5bEdrOFBGYXFpelNnRUtLN2hLUWxxZjZoekhueHRjLUJ4aVJrNEFqSWtDUnNTVDlJSkxXM043R1lDbFdBME13ZHJ3?oc=5" target="_blank" rel="noopener">뉴욕시 공립학교, 올해부터 중학교까지 AI 사용 전면 금지</a> <span style="color:#718096;font-size:.86em;">· ABC News · 9/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE01cElOY1NWc1l2VkR3anlONkxHajQzRVYwR1ZZbU9Ra0ZPZGdXSTduR2xvQlYta0pWMmo4WkcxbVNLOVk2TVVUOXo3SG56SkJSaWR3UFdhSTJnU3BEeG8xcUxOUU80MzgzTE9tSw?oc=5" target="_blank" rel="noopener">교사 6%만이 "학교의 AI 정책이 명확하다"고 응답</a> <span style="color:#718096;font-size:.86em;">· The Next Web · 9/15</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiqwFBVV95cUxOZ3phZHJLaS11WnpaTHFvWnBLUWw0UXBBU2FCN2I1R3JoZ0tZWmNuS3FLSzJTcF80YkN2MzZ5ZWRKbjFFSXI0THF1b043LVNHaTRZRmI2c3pGVGh0a0s5eHRXM3VZZldnTWU2QlpfOVl6MFdmb3BVa3BxU2o2RWMwM1FadGptMmtOSzRwVzVkZktVTFlNZ29YRWNYQ2RtdUF6b0I0R2hHcnp3eWc?oc=5" target="_blank" rel="noopener">AI 금지만으로는 '테크래시'를 잠재울 수 없다, 학부모 단체들의 경고</a> <span style="color:#718096;font-size:.86em;">· Education Week · 9/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMicEFVX3lxTE9BcEpBRmhBSm5NWW8xMlhkWENlZDJCT0lxcDk3VG5qbjBVbFNaNklMU1lYTXZYVzY2alhzbGoxMEFXekltTzI3NjQ1R05INFp6dmFtOWt4SUhCWlhyVTZsTmxKbWpEekVrNlc5ajhEdW4?oc=5" target="_blank" rel="noopener">한국남부발전, 2026년 하반기 신입사원·별정직 76명 공개 채용… ‘AI 리터러시’ 평가 도입</a> <span style="color:#718096;font-size:.86em;">· 에너지코리아뉴스 · 9/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMitwFBVV95cUxQc0V6cFBKRWVXTkRYS2hsRFZzSEEzejVOTGtmb1NPZkZJRW9sMTVNT1IyVy1kQ2ZoanN0Vl81X2NubncxOUJ0SkpXVlNrS29uZkpBTDJsSWYxbmR1eEFueXRZZGZLOFQ2SDRTdFh2Tno3LXhLdUJsV2NvZDdzR1hPYXVKbHRVREhOQ1JyUEFrNkZyVXdOdUFCSUtHLWxvV3RvTXlmZFVSNFZ6WkxKNF9SUzJSdnFERHPSAcsBQVVfeXFMTmdOTGlqQ3B6Um5xWWdvakF6ZDBEZEt5dDFBenFDNGFQcVJXeFo5U3VPWUE4cklBNU5NT3VQbk9DbmE3X2dKbllfaFVuOFFxVkdKUmN3UVVvaEFNeldoT3lOSm1xQjdwd2RzNzk4aU5MZXlvYTJjeHpPZmVPN1lMYl9MeFI2VkVGU0wza3BLSWx1SElROVBJYXhTd3VPam9oMFEtQXUzMWxUYUF5XzhRYzc0eDJxTng5WEpoT2N5X2d1X29aU1pwcjhfUTA?oc=5" target="_blank" rel="noopener">데이턴대학교, 신입생 전원 AI 과목 이수 의무화</a> <span style="color:#718096;font-size:.86em;">· WHIO TV · 9/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMib0FVX3lxTFB1UEo3UktyS1ZpYVZiS2tJYmxIZ3Y4bVR4bUE5ejRvOFFNOHEwOHdhanlzMEYyRnN5TmZiYW1vNU5RcEVTYmtuT2x0QmlaMndqQXE4OV9ELTRoTjNNMW84UnpKdnp4cXlUb2tDMVg2WQ?oc=5" target="_blank" rel="noopener">'경주시민 AI 학교' 출범…단기 강좌서 상설 교육으로</a> <span style="color:#718096;font-size:.86em;">· kyongbuk.co.kr · 9/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiakFVX3lxTE1Icmx2NU9lRHJ0MGZSazFBQUxjYnhxeTFIZWRIU05xVWZMaEZZUkFZb1EyVk5naVdQeUk2R05NRDVqSk92dzcyWHdBSUMwbEViWjhiV1VZclhnNkRMRXJUbGVqOHg2V0N4UEE?oc=5" target="_blank" rel="noopener">팀스파르타, 국내 10대 그룹 9곳에 AI 교육 제공…계약 규모 220% 증가</a> <span style="color:#718096;font-size:.86em;">· AI타임스 · 9/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiYEFVX3lxTFBpaE1zb3RWLXZLb2hpSXVxWEVySXAzSEdSTGZGOEFTanV2c0NkaWpxZEtBOXBYX2ZoaW42cmVobk5kcUhyV3RqVWloclhZNGd4cVVUTE85OWJDSGtPQ2dmRNIBYEFVX3lxTFBpaE1zb3RWLXZLb2hpSXVxWEVySXAzSEdSTGZGOEFTanV2c0NkaWpxZEtBOXBYX2ZoaW42cmVobk5kcUhyV3RqVWloclhZNGd4cVVUTE85OWJDSGtPQ2dmRA?oc=5" target="_blank" rel="noopener">美대학생들, AI 의존해 사고 포기…MIT "인지적 항복" 경고</a> <span style="color:#718096;font-size:.86em;">· 연합뉴스 · 9/16</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMilAFBVV95cUxOci1Rb2czVENhNS1hb3UtWlRSVGFMbkNjbm00R3N1UU5LdVlMLTNHN3dCR1ZBaWdDOEFLa0hXYVlNTFhsOFkwRUNoUzJzQjF4ZmZFRXR1VWZuWmJncFcyS2J5SjhBTXNVc012T0VLTUtNOHZHWWZEMW0wYzB4S0JRa3FrVDlsYTNTeFg0ZERpODd0VWZv?oc=5" target="_blank" rel="noopener">OECD "AI가 학업성취 낮추지만, 적정 사용자는 비사용자와 비슷"</a> <span style="color:#718096;font-size:.86em;">· fortune.com · 9/14</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMioAFBVV95cUxPRTdyU2NmdFg2TEE4dTBlVnFoMWczT1JDbXNoOTFZTWpxWTgwbjk5SnMyaHVFSWVUbC1qQzdrRXFiUS11Sy1mQzZ4S0VzcDc4U2dRU1N6YkczOFdoeWpsQXd1R0g3WnVKQjBjNlViZTJmYklRVHh0TjNEcjg0M1hHdFlUMlZ1Yl9fQlBOLUR6SFpyZ1JLQzZnUnNNUnM5NENS?oc=5" target="_blank" rel="noopener">보스턴대, 영문학 전공자에 'AI 없이 글쓰기' 요건 신설</a> <span style="color:#718096;font-size:.86em;">· Law Commentary · 9/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMi3AFBVV95cUxPMXZiNE9hakQ3YnMzb01LYjJnQXZnUWp2U05nOV9LWkVIWDlvTVp1QWM1LTdvbmNrMXg4a3V0cUF0S09hZ2pDTWFwbkdNXzB5cEVWeXVCUFI0b3drTDROVzZOTHFsZXhuZUVMOHc2QlhkaEwwSVVnRDcwNXhVVXU3b2VUWEh3S0N0b2pfNWo4SzdlQ2dXM1I1X0RIMW8wWHJCMXdOOW9jck05ZlU3MWhpVklJOXFJQlk3dWMwUmhsUmlsMmNzbnBZMmpDSnY5V2xaZVp3UlV5ZFBMZzRn?oc=5" target="_blank" rel="noopener">"플로리다는 아이들의 유년기를 챗봇에 아웃소싱하지 않겠다"…AI 교실 규정 도입</a> <span style="color:#718096;font-size:.86em;">· News4JAX · 9/17</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMibEFVX3lxTE1nWkpiTnFJaFE0UDl2ZEt4VFN4bmc2NENCN3BFc0xPbkZ1T216NGt5R2FFYWhKOHVxME1zWkVaRGlQa29JZFpjemZFY09iMGN3eEwwcDd3QnhScWpKU3hBSWFiemJULXRrTVZJb9IBcEFVX3lxTE4xNUJTdnVJbFlNeXBDSzI0bjI2c2x6bXFUeWNQR3FVaVE4bHhtOHNSeUV4dVBVVmhsaDdPVm84R09OQmc3SjF5Q0VKcHZNX1J1Q2pNanFHd0FncU5lWVRZTDZSSE5uU2ZTNDNpYnNXNzc?oc=5" target="_blank" rel="noopener">제주교육청, 고교 학부모 대상 AI 진로교육…생성형 AI 활용 실습</a> <span style="color:#718096;font-size:.86em;">· 미디어제주 · 9/18</span></li>
        <li><a href="https://news.google.com/rss/articles/CBMiigFBVV95cUxPZWIzdE4zdndtOXdjazRTcWtaZFRPcGxkN0YwYzRKcldkSFcwVDgyUWVQMlNTZk9WTlh1NTBDU3lMVlp1T2FPQXpvV0ZqMmt0ZDZKdk5BT0RkRDN1MXE4Wmx6SXdCc09ObVlFWWl6ay14bkdQMUx5Y1g1Q2FUakwzRjVFc2J1cnlramc?oc=5" target="_blank" rel="noopener">[최홍규의 AI 리터러시] AI 조기교육, 정답은 잘 가르쳐도 아이 마음은 못 읽는다</a> <span style="color:#718096;font-size:.86em;">· 글로벌이코노믹 · 9/14</span></li>
      </ul>

      <p style="margin-top:22px;padding:14px 16px;background:#f7f9fc;border-radius:8px;font-size:.86em;color:#5e6b7d;line-height:1.75;">티움 위클리는 매일 아침 AI가 국내외 뉴스를 추려 정리한 브리핑을, 사무국이 한 주 단위로 다시 읽고 흐름과 생각을 더해 씁니다. 기사 내용은 각 원문을 기준으로 하며, 주제 분류와 판단은 사무국의 것입니다.</p>

      <p style="margin-top:24px;">감사합니다.<br><strong>사단법인 티움 사무국장 최주안 드림</strong></p>
`,
  },

];

/* ─────────────────────────────────────────────────
   비공개 초안 — 웹사이트에 표시되지 않습니다.
   금요일 예약 작업이 여기에 다음 호 초안을 넣습니다.
   검토 후 게시하려면 객체를 위 WEEKLY_DATA 배열 맨 앞으로 옮기세요.
   ───────────────────────────────────────────────── */
window.WEEKLY_DRAFTS = [

];
