# BRINGGREEN 마크업 / 레이어 네이밍 컨벤션

> 뚜레쥬르 작업에 적용한 사용자 제공 `markup-convention(1).md` 원칙을 브링그린에 맞게 정리. **기존 Figma에 적용된 이름을 우선**한다.

## 명명 규칙

| Figma 표기 | 해석 | 예시 |
|---|---|---|
| `header`, `footer` | 시맨틱 태그 | `<header>`, `<footer>` |
| `section.hero` | 태그 + 클래스 | `<section class="hero">` |
| `.product-info` | 기본 div + 클래스 | `<div class="product-info">` |
| `h2.section-title` | 제목 태그 + 클래스 | `<h2 class="section-title">` |
| `article.product-card--blue-bean-lotion` | 태그 + modifier 클래스 | `<article class="product-card--blue-bean-lotion">` (필요 시 `product-card` 공통 클래스 함께) |
| `img.product-hover` | 이미지 요소의 역할 | `<img class="product-hover" ...>` |
| `button.carousel-next` | 인터랙션 | `<button class="carousel-next" type="button">` |
| `a.event-more` | 이동 링크 | `<a class="event-more" href="...">` |
| `span.discount-rate` | 텍스트 | `<span class="discount-rate">` |
| `.line-overlay` | 장식/딤 | `div.line-overlay` 또는 CSS pseudo-element |

- 소문자 kebab-case, 역할 중심 이름. 섹션 `section.*`, 반복 항목 `article.*` 또는 `li.*`, 이미지 `img.*`, 조작 버튼 `button.*`.
- 원본 Figma의 `article`, `li`, `button` 표기를 무조건 기계적으로 복사하지 않는다. 실제 의미와 HTML 표준을 우선한다.
- 클래스 중복 없이 공통 컴포넌트는 같은 클래스 재사용. BEM modifier에 공통클래스가 필요하면 둘 다 적용한다: `class="product-card product-card--blue-bean-lotion"`.
- 별도의 페이지/섹션에 속한 목록이라도 동일한 상품 카드는 동일한 내부 구조와 클래스 사용.

## HTML 기본 구조

```html
<header>
    <div class="inner">
        <h1 class="logo"><a href="./index.html">BRINGGREEN</a></h1>
        <!-- Figma header UI -->
    </div>
</header>
<main>
    <section class="hero" aria-label="브링그린 메인 배너"></section>
    <section class="best-items"><div class="inner"></div></section>
    <!-- 나머지 실제 Figma 시각적 순서대로 -->
</main>
<footer><div class="inner"></div></footer>
```

- 위 마크업은 **명명법 예시**이며 실제 레이아웃/완성 소스가 아니다.
- 로고는 `h1.logo > a` 기본. 섹션 제목 `h2`, 카드 제목 `h3`.
- 버튼/링크 중첩 금지. 반복 목록이라면 `ul > li`를 사용하되 각 `li` 안에 링크와 별개의 상품 액션 버튼을 둘 수 있다.
- 내부 콘텐츠 너비 기준: `.inner { width: 100%; max-width: 1200px; margin-inline: auto; }`. 바깥 여백은 실제 디자인 및 반응형에 따름.
- `main` 내 섹션의 **표시 순서는 Figma 캔버스에서 실제 보이는 위아래 순서**로 정한다. Figma 레이어 패널의 쌓임 순서가 본문 순서와 다를 수 있다.

## 버튼 / 상태 / 이벤트

- 화면 전환 또는 탭/슬라이드 이동: `<button type="button">`; 다른 페이지 이동: `<a>`.
- 상태는 `.tab.active`, `.product-card.is-hovered` 등 기본 클래스 + 상태 클래스 사용.
- Swiper의 필수 구조는 `.swiper > .swiper-wrapper > .swiper-slide`; 목록이면 `ul/li` 선택 가능.
- JS 셀렉터는 별도 `data-*`를 써도 좋으나, 기존 Figma에서 매핑된 CSS 클래스명 변경을 피한다.

## 이미지 / 아이콘

- 상품 이미지: `<img>` 두 장(default + hover) 또는 시맨틱에 맞는 `<picture>`/CSS 전환.
- 장식 배경과 반투명 딤은 CSS `background` 또는 `::before/::after` 가능. 텍스트가 이미지에만 들어가도록 하지 않는다.
- 아이콘은 SVG 또는 Figma 에셋. 외부 아이콘으로 무단 교체하지 않는다.
- 자산 경로는 절대경로 `/images/...`보다 `./images/...` 형태를 우선해 GitHub Pages 하위 경로를 지원한다.

## CSS 구분

- `default.css`: Pretendard(원본 확인 후), reset, 전역 기본.
- `token.css`: Figma Variables, Text Styles, Effect Styles 매핑 및 CSS custom properties.
- `style.css`: PC 및 공통 레이아웃, 컴포넌트.
- `tablet.css`, `mobile.css`: 추가·변경만 override. 똑같은 선언 통째 복사하지 않는다.
- Figma 1920px 프레임은 **검수 기준이지 고정 CSS 너비가 아님**.

## 우선순위

1. 사용자의 최신 명시 지시
2. 최신 Figma 실제 속성·디자인
3. 이 프로젝트의 `AGENTS.md`
4. 이 컨벤션과 기존 TLJ 관례
5. 일반 웹 접근성·표준 모범 사례

모순이 확인되면 임의로 고치지 말고 변경/선택 근거를 기록한다.
