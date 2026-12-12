# 브레드크럼 Breadcrumb

`Breadcrumb`에 경로별 `text`와 `href`를 담은 `items`를 전달하면 상위 메뉴로 돌아가는 경로를 표시할 수 있습니다.

## 기본

방문 기록 대신 사이트의 메뉴 구조에서 경로를 만듭니다. 페이지가 바뀌면 마지막 항목도 새 제목으로 갱신합니다.

<div class="demo vp-raw"><ReactDemo name="Breadcrumb" /></div>

<<< ./demos/Breadcrumb.tsx

## 현재 페이지도 링크로 만들어야 하나요? {#usage-tip}

마지막에는 현재 페이지 이름을 두고 상위 경로만 이동할 수 있게 합니다. 같은 페이지의 소제목으로 이동하려면 [본문 내 탐색](/components/in-page-navigation)을 사용합니다.

## API

## Breadcrumb

<ComponentApi name="Breadcrumb" />
