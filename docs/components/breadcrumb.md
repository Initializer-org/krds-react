---
title: 브레드크럼 Breadcrumb 경로와 현재 페이지 표시
description: 'React Breadcrumb의 items로 홈부터 현재 페이지까지 경로를 만드세요. 마지막 링크의 disabled 설정과 aria-current 동작을 TSX 예제로 확인하세요.'
---

# 브레드크럼 Breadcrumb

React 브레드크럼 UI는 `Breadcrumb`의 `items`에 홈부터 현재 페이지까지 순서대로 경로를 넣어 만듭니다. 마지막 항목에 `disabled: true`를 주면 이름만 남고 링크 이동은 막힙니다.

## 기본

각 항목에 `text`와 `href`를 지정합니다. 아래 예제에서 홈은 클릭할 수 있고, 현재 페이지인 ‘민원 신청’은 텍스트로 표시됩니다.

<div class="demo vp-raw"><ReactDemo name="Breadcrumb" /></div>

<<< ./demos/Breadcrumb.tsx

## 현재 위치와 상위 경로 구분 {#example}

‘홈 → 시작하기 → 단계별 신청’에서 앞의 두 항목은 상위 페이지로 이동합니다. [items](/components/breadcrumb?tab=api#api-breadcrumb-prop-items)의 마지막 항목에는 `aria-current="page"`가 자동으로 붙습니다. 이 항목에 `disabled: true`를 지정하면 `href`가 제거되어 현재 페이지를 다시 열지 않습니다.

탭 키로 상위 경로 두 곳만 방문하는지 확인하세요. [사이드 메뉴](/components/side-navigation)와 함께 사용한다면 [ariaLabel](/components/breadcrumb?tab=api#api-breadcrumb-prop-aria-label)로 두 탐색 영역을 구별하세요.

<div class="demo vp-raw"><ReactDemo name="BreadcrumbCurrent" /></div>

<<< ./demos/BreadcrumbCurrent.tsx

## 경로가 바뀌면 어떤 값을 갱신하나요? {#route-change}

현재 경로에 해당하는 메뉴의 상위 항목을 찾아 `items`를 다시 만드세요. 예를 들어 ‘단계별 신청’에서 ‘신청 내역 조회’로 이동하면 마지막 항목의 `text`와 `href`를 함께 바꾸고 `disabled: true`를 유지합니다. 브라우저의 방문 순서가 달라도 같은 URL에는 같은 경로가 표시됩니다.

## 현재 페이지도 링크로 만들어야 하나요? {#usage-tip}

마지막에는 현재 페이지 이름을 두고 상위 경로만 이동할 수 있게 합니다. 같은 페이지의 소제목으로 이동하려면 [본문 내 탐색](/components/in-page-navigation)을 사용합니다.

## React에서 탐색 영역이 여러 개라면 어떻게 구분하나요? {#implementation}

`Breadcrumb`의 `ariaLabel`에 ‘현재 위치’처럼 용도가 드러나는 이름을 지정합니다. `items`의 각 `text`에는 해당 메뉴 이름을 씁니다.

## API

## Breadcrumb

<ComponentApi name="Breadcrumb" />
