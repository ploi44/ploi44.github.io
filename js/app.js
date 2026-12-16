// 버전 나무 인포그래픽(어두운 판): 이력서의 연도별 도입 표 기준
const S=document.getElementById('tree'),W='#F4F1FB',M='#9A92B5',F='rgba(255,255,255,.07)',L='#B7A3FF',D='#7C5CFF';
const X=y=>70+(y-2018)*120, END=X(2026.45), TR=262, NEW=184, ONL=338, LITE=112;
let g='<defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B7A3FF" stop-opacity=".28"/><stop offset="1" stop-color="#B7A3FF" stop-opacity="0"/></linearGradient></defs>';
const T=(x,y,t,o={})=>g+=`<text x="${x}" y="${y}" font-size="${o.s||12.5}" font-weight="${o.w||400}" fill="${o.c||M}" text-anchor="${o.a||'start'}" letter-spacing="${o.ls||0}">${t}</text>`;
// 시기 표시: 가는 괄호선
[[2018,2021,'에이엠아이시스템즈','주 개발자 · PL'],[2021,2023,'','PM · 팀원 7명'],[2023,2026.45,'서울시스템','팀장 · PL']].forEach(([a,b,c,r])=>{
  const x0=X(a)+4,x1=X(b)-4;
  g+=`<path d="M${x0} 40 V34 H${x1} V40" fill="none" stroke="${b>2023?L:'rgba(255,255,255,.35)'}" stroke-width="1"/>`;
  g+=`<text x="${x0}" y="24" font-size="13" fill="${W}" font-weight="600">${c}<tspan fill="${M}" font-weight="400" dx="${c?8:0}">${r}</tspan></text>`});
// 격자와 연도
for(let y=2018;y<=2026;y++){g+=`<line x1="${X(y)}" y1="58" x2="${X(y)}" y2="372" stroke="${F}"/>`;T(X(y),396,y,{a:'middle',s:12.5,c:y==2018||y==2023?W:M,w:y==2018||y==2023?600:400,ls:.5})}
g+=`<rect x="${X(2023)}" y="58" width="${END-X(2023)+8}" height="314" fill="rgba(183,163,255,.05)"/>`;
g+=`<line x1="${X(2023)}" y1="58" x2="${X(2023)}" y2="372" stroke="${L}" stroke-opacity=".6" stroke-dasharray="2 4"/>`;
T(X(2023)+10,76,'2023.01 사업 양수도 · 고용승계',{c:L,s:12});
// 줄기와 가지
const curve=(x0,y0,y1)=>`<path d="M${x0} ${y0} C ${x0+44} ${y0}, ${x0+36} ${y1}, ${x0+84} ${y1} H ${END}" fill="none" stroke="${L}" stroke-width="1.6"/>`;
g+=`<line x1="${X(2018)}" y1="${TR}" x2="${END}" y2="${TR}" stroke="${W}" stroke-width="2.6"/>`;
g+=curve(X(2019),TR,NEW)+curve(X(2020),TR,ONL)+curve(X(2022),NEW,LITE);
g+=`<circle cx="${X(2018)}" cy="${TR}" r="4" fill="${W}"/>`;
const lab=(x,y,t,s,a='start')=>g+=`<text x="${x}" y="${y}" text-anchor="${a}" font-size="14.5" font-weight="600" fill="${W}">${t}<tspan font-size="12" font-weight="400" fill="${M}" dx="7">${s}</tspan></text>`;
lab(X(2018),TR+32,'최초 버전','2018');
T(X(2019.25)-6,TR+32,'기존 버전 확대',{s:12});
lab(X(2019)+90,NEW-18,'신규 버전','2019');
lab(X(2020)+90,ONL+32,'온라인 전문매체용 버전','2020');
lab(X(2022)-96,LITE+30,'경량화 버전','2022');
// 언론사 점
const K={지:'지역 일간지',경:'경제지',온:'온라인 전문매체',전:'전국 종합일간지'};
const dots=(yr,y,list,pm)=>[...list].forEach((m,i)=>{const cx=X(yr)+i*15,c=y==TR?W:L;
  g+=`<circle cx="${cx}" cy="${y}" r="5" fill="${pm?'#1D1638':c}" stroke="${c}" stroke-width="1.6"><title>${Math.floor(yr)} · ${K[m]} · ${pm?'PM':'PL'}</title></circle>`});
dots(2018.3,TR,'지',0);dots(2019.3,TR,'지지경',0);dots(2019.8,NEW,'지지',0);dots(2020.5,NEW,'경전',0);
dots(2020.85,ONL,'온',0);dots(2021.3,NEW,'지지지',1);dots(2021.55,ONL,'온',1);dots(2022.5,ONL,'온',1);dots(2022.8,LITE,'경',1);
// 운영 기간 주요 작업
const ms=[[2024.79,'2024.10','이미지 변환 예외 처리'],[2024.96,'2024.12','편집 잠금 일괄 해제'],[2025.08,'2025.02','기사 목록 조회 3초대 → 1초 미만'],[2025.58,'2025.08','기사 이관 · 누락 사진 일괄 복구'],[2026.25,'2026.04','검색 색인 4시간 중단 복구']];
const tx=[800,836,872,944,1012];
ms.forEach(([yr,d,t],i)=>{const x=X(yr);
  g+=`<line x1="${tx[i]}" y1="${TR-38}" x2="${x}" y2="${TR-7}" stroke="${M}" stroke-width=".8"/>`;
  g+=`<rect x="${x-4}" y="${TR-4}" width="8" height="8" transform="rotate(45 ${x} ${TR})" fill="#1D1638" stroke="${W}" stroke-width="1.4"/>`;
  T(tx[i],TR-44,i+1,{a:'middle',c:W,w:600,s:13})});
T(END,TR+32,'2026년 최소 12곳 지원',{a:'end',c:L,w:600,s:13});
// 아래 구분선
g+=`<line x1="${X(2018)}" y1="428" x2="${END}" y2="428" stroke="rgba(255,255,255,.14)"/>`;
// 아래 왼쪽: 누적 도입 계단선
const cum=[[2018,1],[2019,6],[2020,9],[2021,13],[2022,15]],B=574,H=v=>B-v*7.2;
T(X(2018),458,'누적 도입 언론사',{c:W,w:600,s:13.5});
let path=`M${X(2018)} ${B}`;cum.forEach(([y,v],i)=>{path+=` V${H(v)} H${i<4?X(y+1):X(2022)+70}`});
g+=`<path d="${path} V${B} Z" fill="url(#ar)"/><path d="${path.replace(/^M\S+ \S+/,`M${X(2018)} ${H(1)}`)}" fill="none" stroke="${L}" stroke-width="1.6"/>`;
g+=`<line x1="${X(2018)}" y1="${B}" x2="${X(2022)+70}" y2="${B}" stroke="rgba(255,255,255,.2)"/>`;
cum.forEach(([y,v])=>{g+=`<circle cx="${X(y)}" cy="${H(v)}" r="3.2" fill="${W}"/>`;
  g+=`<text x="${X(y)+8}" y="${H(v)-10}" font-size="${y==2022?30:22}" font-weight="300" fill="${W}" letter-spacing="-.5">${v}<tspan font-size="12" fill="${M}" dx="3">곳</tspan></text>`;
  T(X(y),B+18,y,{a:'middle',s:11.5})});
// 아래 오른쪽: 번호 설명
T(X(2023)+12,458,'서울시스템에서 한 주요 작업',{c:W,w:600,s:13.5});
ms.forEach(([yr,d,t],i)=>{const y=488+i*23,x=X(2023)+12;
  T(x,y,i+1,{c:W,w:600,s:13});T(x+22,y,d,{c:L,s:12.5});T(x+82,y,t,{c:W,s:13})});
S.innerHTML=g;
// 처리 흐름 탭
const tabs=[...document.querySelectorAll('.tabs button')];
tabs.forEach((b,i)=>b.addEventListener('click',()=>{tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i==j);document.getElementById('fl'+j).hidden=i!=j})}));
