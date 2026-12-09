# BRINGGREEN Figma → 코드 구현 대상 맵

## 정확한 출처

- Figma file key: `0MfKq8ba2I5OfxYB2Xg0HF`
- PC 완성 프레임: `113:133` (`PC`)
- NEW ARRIVALS 두 번째 페이지: `124:9077` (`.new-arrivals-layout--page-02`), **PC 프레임 바깥에 따로 있음**.
- 반드시 구현 직전에 Figma를 다시 읽어 현재 내용/레이어명/이미지와 대조한다.

## 최근 정리된 주요 레이어 / 기능

| Figma 레이어명 | HTML/CSS 역할 | 데이터 / 동작 주의 |
|---|---|---|
| `header` | 사이트 상단 | 메뉴, 검색, 마이, 찜, 장바구니 |
| `section.hero` | 상단 메인 슬라이더 | 총 3개 hero 배너, 카피 및 도트 |
| `section.categories` | 카테고리 목록 | 카테고리 8개가 PC에서 확인됨(최종 수량 재검증) |
| `section.best-items` | 베스트 상품 | 상품 기본/호버 이미지 + 가격 등 |
| `section.new-arrivals` | 뉴어라이벌즈 | 페이지 01 티트리 토너·크림 |
| `.new-arrivals-layout--page-02` | 뉴어라이벌즈 2페이지 | 페이지 02 블루빈 로션·크림 |
| `aside.membership-benefit` | 중간 멤버십 혜택 배너 | 문구/이미지/버튼 |
| `aside.shipping-benefit` | 배송 혜택 배너 | 문구/이미지/버튼 |
| `section.recommendation` | 피부 고민별 추천 | 다섯 탭과 상품 카드, 필요한 데이터 확인 |
| `section.reviews` | 리뷰 슬라이드 | 제공된 리뷰 카드 및 좌우 이동 |
| `header.event-heading` | 이벤트 섹션 제목 | 아래 두 이벤트 카드와 하나의 섹션으로 조합 |
| `article.event-card--olive-young` | 올리브영 브랜드 좋아요 이벤트 | 실제 이벤트/링크 검증 필요 |
| `article.event-card--super-lemon` | 슈퍼레몬 첫 구매 이벤트 | 실제 이벤트/링크 검증 필요 |
| `section.skincare-lines` | 제품 라인 카드 | 징크테카 / 블루빈 / 슈퍼레몬 / 티트리 |
| `footer` | 하단 회사/이용약관 | 링크 및 사업자/연락처 원본 확인 |

**중요:** 레이어 패널에서 나열되는 직계 자식 순서는 시각적 페이지 섹션 순서와 다를 수 있으므로, 최종 HTML 섹션 순서는 Figma 캔버스 내 실제 시각적 위→아래 기준으로 확인.

## 상품 카드 기본 구조 (명명 예시)

```text
article.product-card--[name]
├── .product-media
│   ├── img.product-default
│   ├── img.product-hover
│   └── .product-actions
│       ├── button.wishlist
│       └── button.add-to-cart
└── .product-info
    ├── .product-pricing
    │   ├── span.discount-rate
    │   └── strong.sale-price
    ├── del.original-price
    ├── p.product-name
    ├── .product-benefit > span.product-benefit
    └── span.product-line
```

- 레이어명을 해석하기 위한 스키마임. 실제 마크업은 원본 데이터, 접근성, 링크 구조를 확인하여 결정.
- 이미지와 제품명 / 가격 정보의 역할이 바뀌지 않도록 작업.

## 뉴어라이벌즈 2페이지

```text
.new-arrivals-layout--page-02
└── .new-arrivals-layout
    ├── img.new-arrivals-featured
    └── .new-arrivals-products
        ├── .new-arrivals-product-list
        │   ├── article.product-card--blue-bean-lotion
        │   └── article.product-card--blue-bean-cream
        └── .carousel-pagination
            ├── button.carousel-prev
            ├── span.page-count
            └── button.carousel-next
```

- 이 프레임은 **두 번째 페이지 콘텐츠의 참고 원본**이므로 별도 페이지로 배포하지 않는다. `section.new-arrivals` 안에서 page 1/page 2의 데이터 또는 Swiper 슬라이드로 연결한다.
- 슬라이드 전환 후 동일 UI의 page indicator가 `1 / 2` → `2 / 2`가 되도록 처리.
