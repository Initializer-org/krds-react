# 브레드크럼 Breadcrumb

React 브레드크럼 UI는 현재 페이지가 메뉴 구조의 어디에 있는지 보여 줍니다. `Breadcrumb`의 `items`에 홈부터 현재 페이지까지 순서대로 `text`와 `href`를 지정하세요.

## 기본

방문 기록 대신 사이트의 메뉴 구조에서 경로를 만듭니다. 페이지가 바뀌면 마지막 항목도 새 제목으로 갱신합니다.

<div class="demo vp-raw"><ReactDemo name="Breadcrumb" /></div>

<<< ./demos/Breadcrumb.tsx

## 현재 위치와 상위 경로 구분 {#example}

‘홈 → 시작하기 → 단계별 신청’에서 앞의 두 항목은 상위 페이지로 이동합니다. [items](/components/breadcrumb?tab=api#api-breadcrumb-prop-items)의 마지막 항목에는 `aria-current="page"`가 자동으로 붙습니다. 이 항목에 `disabled: true`를 지정하면 `href`가 제거되어 현재 페이지를 다시 열지 않습니다.

탭 키로 상위 경로 두 곳만 방문하는지 확인하세요. [사이드 메뉴](/components/side-navigation)와 함께 사용한다면 [ariaLabel](/components/breadcrumb?tab=api#api-breadcrumb-prop-aria-label)로 두 탐색 영역을 구별하세요.

<div class="demo vp-raw"><ReactDemo name="BreadcrumbCurrent" /></div>

<<< ./demos/BreadcrumbCurrent.tsx

## 현재 페이지도 링크로 만들어야 하나요? {#usage-tip}

마지막에는 현재 페이지 이름을 두고 상위 경로만 이동할 수 있게 합니다. 같은 페이지의 소제목으로 이동하려면 [본문 내 탐색](/components/in-page-navigation)을 사용합니다.

## React에서 탐색 영역이 여러 개라면 어떻게 구분하나요? {#implementation}

`Breadcrumb`의 `ariaLabel`에 ‘현재 위치’처럼 용도가 드러나는 이름을 지정합니다. `items`의 각 `text`에는 해당 메뉴 이름을 씁니다.

## API

## Breadcrumb

<ComponentApi name="Breadcrumb" />
