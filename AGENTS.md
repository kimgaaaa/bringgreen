# BRINGGREEN 퍼블리싱 작업 지침 (Codex / VS Code)

> 이 파일은 프로젝트 전체의 작업 규칙입니다. 코드를 작성하거나 수정하기 전에 반드시 읽습니다. 현재 단계는 **퍼블리싱 전 준비**이며, 이 파일의 존재만으로 구현이 완료된 것은 아닙니다.

## 0. 원칙 및 기준 자료

- 목표: BRINGGREEN 브랜드 홈페이지의 **사용자가 제작한 Figma 디자인을 충실히 퍼블리싱**한다. 새 디자인을 창작하거나 이미지를 마음대로 바꾸지 않는다.
- 원본 Figma: https://www.figma.com/design/0MfKq8ba2I5OfxYB2Xg0HF/%EB%B8%8C%EB%A7%81%EA%B7%B8%EB%A6%B0?node-id=113-133&m=dev
- Figma file key: `0MfKq8ba2I5OfxYB2Xg0HF`, PC frame: `113:133` (최근 레이어명 `PC`)
- NEW ARRIVALS 두 번째 페이지: `124:9077` (별도 프레임: `.new-arrivals-layout--page-02`)
- 반드시 순서대로 읽을 파일: `AGENTS.md` → `docs/markup-convention.md` → `docs/figma-map.md` → `docs/asset-manifest.md` → `docs/qa-checklist.md`.
- Figma 링크, 레이어명, 실제 이미지 파일은 작업 시작 시 다시 확인한다. 이 문서에 적힌 기획은 원본과 충돌할 때 Figma 최신 디자인 및 사용자 명시 지시를 우선한다.

## 1. 절대 변경 금지

- 허락 없이 Figma 레이어의 **위치·크기·색상·텍스트·이미지·효과**를 수정하지 않는다. 레이어명도 별도 지시가 없다면 변경하지 않는다.
- 기존 코드가 있다면 우선 읽고 필요한 코드만 국소 수정한다. 기능을 없애거나 전체 파일을 덮어쓰지 않는다.
- 기존 클래스·ID, 데이터 구조, 외부 라이브러리 설정을 함부로 바꾸지 않는다.
- 원본 이미지·브랜드 로고·제품명·제품 라벨을 임의로 생성/수정하지 않는다. 특히 제품 포장에 인쇄된 텍스트 왜곡 금지.
- 사용자가 정한 이벤트 문구·가격·할인율을 임의 수정하지 않는다. 기획용 이벤트 내용을 실제 진행 중인 공식 이벤트처럼 표현하지 않는다.
- 시안을 구현하는 단계에서는 추가 UI/섹션/배너/기능을 발명하지 않는다. 구현 불가 항목은 목록으로 남긴다.

## 2. 기술 스택

- Vanilla **HTML5 + CSS3 + JavaScript (ES6+)** 사용. 프레임워크, TypeScript, 번들러, 빌드 도구는 요청하지 않는 한 도입하지 않는다.
- 외부 라이브러리는 필요 기능에 한해 **Swiper.js**(슬라이드), **AOS**(스크롤 애니메이션)을 사용한다. 라이브러리 중복 도입 금지.
- 기본 글꼴은 Figma에서 확인한 값을 우선하며, 현재 참고 폰트는 **Pretendard Variable**이다. 로딩/적용 여부를 브라우저에서 검수한다.
- HTML, CSS, JS는 분리한다. HTML 안에 대량의 inline style / inline script 삽입하지 않는다.
- 들여쓰기 **공백 4칸**, JS 기본 `const`/`let`, 의미 있는 함수명. 주석은 중요한 로직을 설명하고, 기존 주석을 불필요하게 삭제하지 않는다.

## 3. 프로젝트 권장 구조

```text
BRINGGREEN/
├── AGENTS.md
├── index.html
├── styles/
│   ├── default.css         # reset, font
│   ├── token.css           # Figma variables/styles에 근거한 CSS 변수
│   ├── style.css           # 공통 + PC
│   ├── tablet.css          # 태블릿 전용 override (추후 확정)
│   └── mobile.css          # 모바일 전용 override (추후 확정)
├── scripts/
│   └── main.js             # 메뉴, 슬라이드, 탭, 모달 등
├── images/
│   ├── logo/
│   ├── hero/
│   ├── products/
│   ├── categories/
│   ├── lines/
│   ├── events/
│   ├── reviews/
│   └── icons/
└── docs/
    ├── markup-convention.md
    ├── figma-map.md
    ├── asset-manifest.md
    └── qa-checklist.md
```

- 순서: `default.css` → `token.css` → `style.css` → `tablet.css` → `mobile.css`. 추후 CSS 구조를 조정하더라도 PC와 반응형 규칙의 책임을 명확히 유지한다.
- `main.js`는 `defer`로 연결한다. CSS/JS/이미지 경로는 GitHub Pages 프로젝트 하위 경로에서도 작동하는 **상대 경로**를 쓴다 (`./styles/style.css`, `./images/...`).
- 파일이 아직 없다면 별도로 사용자와 합의한 구현 단계에서 생성한다. 여기 문서는 **설정 규칙**이다.

## 4. HTML과 Figma 매핑

- Figma 레이어 이름이 HTML 태그/클래스를 표현할 경우 그것을 우선 따른다: `section.hero` → `<section class="hero">`.
- `.inner`는 내부 콘텐츠의 수평 정렬 기준이며, PC 기준 `max-width: 1200px; width: 100%; margin-inline: auto;`을 기본으로 하되 실제 Figma를 확인해 여백을 조정한다.
- **화면은 1920px 고정 폭이 아니다.** 1920px은 원본 디자인 검수 뷰포트 기준이다.
- `header`, `main`, `footer`와 `section`, `article`, `ul/li`, `h1`~`h3` 등 시맨틱 요소를 사용한다. Figma의 모든 FRAME을 일률적인 `<div>`로 복제하지 않는다.
- `h1.logo`는 헤더 브랜드 로고로, 섹션명은 `h2`, 카드 타이틀은 필요 시 `h3`.
- 반복 상품 카드는 독립 `article.product-card` 구조 + 종류별 modifier 클래스를 기본으로 구현한다. `article.product-card--blue-bean-lotion`과 같은 Figma 네이밍은 클래스 `product-card--blue-bean-lotion`으로 해석한다.
- 가상 마크업이 필요한 경우 `docs/markup-convention.md`를 준수한다.
- Figma 레이어명이 현실 HTML 의미와 어긋나면 보이는 텍스트/동작과 시맨틱을 우선하고 이탈 사항을 보고한다. 예: SVG 장식 레이어를 전부 HTML 요소로 만들지 않는다.

## 5. CSS / 디자인 토큰

- Figma Variables, Text Styles, Effect Styles의 실제 값을 읽어 `styles/token.css`의 CSS 커스텀 프로퍼티에 반영한다. 존재하지 않는 값을 추측해 넣지 않는다.
- 사용자가 정한 브링그린 디자인 컬러와 Figma 색상값을 유지하며, 이미지 재채색·그라데이션 임의 변경 금지.
- 본문 콘텐츠 `.inner`의 최대 너비는 1200px을 기본으로 한다. 양옆 여백/그리드는 화면에 맞게 반응한다.
- 카드·텍스트가 다양한 길이를 감당할 수 있도록 불필요한 고정 높이 금지. 특정 이미지 영역의 비율/크기는 Figma 따름.
- 기본적인 배치는 Grid/Flex/일반 문서 흐름 사용. `position: absolute`는 실제 겹치는 디자인에서만.
- 가로 넘침을 `body { overflow-x: hidden; }`으로 무조건 감추지 않는다. 실제 원인을 수정한다.
- Hover 전용 UI는 키보드 `:focus-visible`/`:focus-within` 및 터치 환경도 검토한다.

## 6. 반응형 정책 (확정/미확정 구분)

- 진행 순서: **PC 완성 → 태블릿 → 모바일**. 디자인 별로 검수하고 다음 단계 진행.
- 기존 TLJ 프로젝트에서 사용한 임시 기준을 **초기 제안**으로만 기록: PC `>= 1025px`, tablet `769–1024px`, mobile `<= 768px`.
- 브링그린의 태블릿/모바일 Figma가 별도 제공되면 **그 디자인의 레이아웃과 실제 브레이크포인트로 확정**한다. 확정 전 모바일 섹션 재배치, 메뉴 구조를 상상해 만들지 않는다.
- CSS를 모바일 우선 또는 PC 우선 한 가지 방향으로 일관되게 유지한다. 이 프로젝트 초기 구조는 PC 기반 + `max-width` override를 기본으로 한다.
- 이미지의 비율, 배너 텍스트의 개행, 상품 그리드 열수와 슬라이드 `slidesPerView`는 화면별 검증 후 결정한다.

## 7. 인터랙션 사양

- **Hero:** Figma에 있는 3개 슬라이드를 기반으로 Swiper 구현. 실제 슬라이드 순서는 화면/사용자 지시 확인, 페이지네이션(도트) 상태 연동. 자동재생 시간·루프는 별도 확정 전 무작정 지정하지 않는다.
- **NEW ARRIVALS:** 1페이지(티트리 토너·크림) + 별도 `124:9077`의 2페이지(블루빈 로션·크림). `1 / 2`와 `2 / 2` 페이지네이션 연동. 슬라이드 항목을 임의 증식하지 않는다.
- **Best Items / Recommendation:** 상품 원본 이미지와 hover 이미지가 Figma에 각각 있으면 전환. 터치에서는 기본 이미지를 안정적으로 유지. 상품 가격·할인율을 원본 그대로 사용.
- **Recommendation:** 5개 피부 고민 탭은 콘텐츠 데이터가 확인될 때만 실제 상품 필터링. 데이터가 없으면 가짜 탭 동작을 만들지 않고 명시.
- **Review:** 제공된 리뷰 카드 기반 슬라이더 및 좌우 버튼 처리. 리뷰 텍스트·작성자·날짜는 원본 보존.
- **Event:** 두 카드(올리브영 브랜드 좋아요 쿠폰, 슈퍼레몬 첫 구매 증정)의 디자인/링크는 Figma 및 제공된 URL 확인. 확인되지 않은 외부 이동 URL을 꾸며 넣지 않는다.
- **Skincare Line:** 징크테카/블루빈/슈퍼레몬/티트리 카드와 각 버튼, 오버레이는 원본에 맞게 구현.
- 헤더 아이콘(메뉴/검색/마이/찜/장바구니)은 사용자가 정한 흐름과 연결할 것. 기능/백엔드가 없으면 존재하지 않는 결제·로그인·장바구니 동작을 성공한 것처럼 만들지 않는다.
- 동작 인터랙션은 마우스·키보드·터치별로 실제 테스트한다.

## 8. 이미지 관리

- 이미지는 **Figma에서 원본을 추출하거나 사용자가 제공한 고화질 파일** 사용. AI 재생성으로 제품과 패키지를 바꾸지 않는다.
- `images/` 하위 파일명은 소문자 **kebab-case**. 예: `tea-tree-toner-default.png`, `tea-tree-toner-hover.png`, `hero-blue-bean.webp`.
- 기본 이미지와 hover 이미지 파일을 별도 관리하고, 실제 파일 존재 여부 확인 후 코딩.
- 로고/선 아이콘은 가능하면 SVG, 누끼 제품은 투명 PNG 또는 alpha가 유지되는 WebP, 사진은 품질 기준에 맞는 WebP/JPG/PNG.
- 이미지 자산을 실제로 추출하지 못했다면 그 사실을 보고한다. Figma 전체 스크린샷을 통짜 이미지로 대체하지 않는다.
- 콘텐츠 이미지에는 상황에 맞는 `alt`, 장식에는 `alt=""` 적용. 파일 이름과 경로를 통일한다.
- 이미지의 크기를 임의로 재조정하거나 비율을 찌그러뜨리지 않는다 (`object-fit` 목적별 선택).

## 9. 접근성 / 안정성 / 퍼포먼스

- 모든 icon-only 버튼에 `aria-label` 부여, 키보드 focus outline 제거하지 않기.
- 비활성 동작을 `href="#"`로 꾸미지 않는다. 이동용은 `<a>`, 상태변경용은 `<button type="button">`.
- 실제 모달 존재 시 Escape 닫기, 닫기 버튼, 포커스 처리/반환, 적절한 aria 속성.
- 원본 이미지에 필요에 따라 `loading="lazy"`, 뷰포트 상단 핵심 배너에 lazy 적용을 피하고 렌더링 점검.
- `prefers-reduced-motion: reduce` 고려.
- Swiper/AOS 초기화 중복, script 에러, 미존재 DOM 접근 방지.

## 10. 구현 및 변경 절차

1. 작업할 프레임 Figma 최신 구조·스타일·실제 자산을 다시 읽고, 대상과 범위를 명시한다.
2. 사용자 제공 컨벤션 및 문서를 읽고 데이터/자산 누락을 확인한다.
3. `token.css`/기본 reset → 시맨틱 HTML → PC CSS → JS 기능 → 태블릿 → 모바일 순으로 구현.
4. 변경할 파일과 영향 범위를 확인하고 **기존 코드를 유지하며 최소 변경**한다.
5. 각 섹션마다 Figma와 브라우저 비교: 크기, 정렬, 여백, 폰트, 이미지 비율, hover, slider, 반응형.
6. 콘솔 에러·404·가로 스크롤·클릭 기능·접근성 확인.
7. 완료 시 변경 파일, 검수 뷰포트, 구현한 기능, 미구현/미확정 항목을 명확하게 보고한다.
8. GitHub 배포는 사용자가 요청할 때 실행한다. 배포 후 캐시/경로 확인.

## 11. 현재 미확정 항목 (구현 전에 확인해야 할 정보)

- 태블릿/모바일 최종 Figma 시안 및 상세 레이아웃.
- Hero 자동재생/루프/전환 시간/화살표 노출 여부.
- Recommendation 탭별 정확한 상품 데이터 및 상태별 디자인.
- 이벤트 링크 URL과 캠페인 실운영 여부(현재는 디자인/포트폴리오 기획으로 취급).
- 상품 이미지 및 hover 자산의 실제 내보내기 파일명/경로.
- 카테고리/상품/이벤트/푸터 링크의 실제 목적지 및 백엔드 범위.

불명확한 항목 때문에 이미 확정된 PC 디자인/레이어가 바뀌어서는 안 된다.
