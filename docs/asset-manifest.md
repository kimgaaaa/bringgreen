# 이미지 / 에셋 확보 목록 (퍼블리싱 전 체크)

> 아래 파일명은 **권장 예시**입니다. 실제 파일이 생성되거나 Figma에서 추출된 상태라고 가정하지 않습니다.

| 종류 | 권장 경로 패턴 | 확보 여부 |
|---|---|---|
| 로고 | `images/logo/bringgreen-logo.svg` | [ ] |
| 히어로 이미지 3장 | `images/hero/hero-01.webp`~`hero-03.webp` | [ ] |
| 카테고리 아이콘 | `images/categories/category-*.png` | [ ] |
| 상품 기본 이미지 | `images/products/{slug}-default.png` | [ ] |
| 상품 호버 이미지 | `images/products/{slug}-hover.png` | [ ] |
| NEW ARRIVALS 티트리 대표/블루빈 대표 | `images/products/new-*.webp` | [ ] |
| 스킨케어 라인 카드 4장 | `images/lines/line-{slug}.webp` | [ ] |
| 이벤트 2장 | `images/events/event-olive-young.webp`, `event-super-lemon.webp` | [ ] |
| 멤버십/배송 중간 배너 | `images/events/banner-membership.webp`, `banner-shipping.webp` | [ ] |
| 리뷰 이미지 | `images/reviews/review-*.webp` | [ ] |
| 헤더 및 UI 아이콘 | `images/icons/*.svg` | [ ] |

## 규칙

1. 실제 사용 전 Figma 에셋 내보내기 여부와 **파일 실존, 투명도, 해상도** 확인.
2. 화장품 제품 원본/패키지 라벨은 AI 이미지로 대체하거나 변형 금지.
3. 목적과 포맷으로 이름 결정. 대문자/공백/한글 경로를 새로 만들지 않는다.
4. 동일 이미지 변형 시 `-default`, `-hover`, `-mobile` 등 명확한 용도 접미사.
5. 이미지 lazy-loading 여부는 LCP 및 실제 위치에 따라 결정. 히어로 첫 장은 지연 로딩을 피한다.
6. 존재하지 않는 이미지 경로를 가정해 `src`를 채우지 말고 미확보로 보고.
