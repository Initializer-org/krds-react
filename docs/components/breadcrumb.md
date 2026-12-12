# 브레드크럼 Breadcrumb

`Breadcrumb`에 경로별 `text`와 `href`를 담은 `items`를 전달하면 상위 메뉴로 돌아가는 경로를 표시할 수 있습니다.

## 기본

방문 기록 대신 사이트의 메뉴 구조에서 경로를 만듭니다. 페이지가 바뀌면 마지막 항목도 새 제목으로 갱신합니다.

<div class="demo vp-raw"><ReactDemo name="Breadcrumb" /></div>

<<< ./demos/Breadcrumb.tsx

## 현재 위치와 상위 경로 구분 {#example}

탐색 영역의 용도를 알리고 마지막 경로는 다시 이동할 수 없게 설정합니다.

<div class="demo vp-raw"><ReactDemo name="BreadcrumbCurrent" /></div>

<<< ./demos/BreadcrumbCurrent.tsx

## 현재 페이지도 링크로 만들어야 하나요? {#usage-tip}

마지막에는 현재 페이지 이름을 두고 상위 경로만 이동할 수 있게 합니다. 같은 페이지의 소제목으로 이동하려면 [본문 내 탐색](/components/in-page-navigation)을 사용합니다.

## React에서 탐색 영역이 여러 개라면 어떻게 구분하나요? {#implementation}

`Breadcrumb`의 `ariaLabel`에 ‘현재 위치’처럼 용도가 드러나는 이름을 지정합니다. `items`의 각 `text`에는 해당 메뉴 이름을 씁니다.

## API

## Breadcrumb

<ComponentApi name="Breadcrumb" />
