# 사이드 메뉴 Side navigation

`SideNavigation` 안에 `SideNavigation.Title`과 `SideNavigation.Menu`를 배치해 한 업무의 하위 화면으로 이동할 수 있게 합니다.

## 기본

`SideNavigation.Item`마다 `SideNavigation.Link`를 넣고 `href`를 해당 업무의 실제 경로로 지정합니다.

<div class="demo vp-raw"><ReactDemo name="SideNavigation" /></div>

<<< ./demos/SideNavigation.tsx

## 현재 메뉴와 상위 메뉴를 어떻게 구분하나요? {#usage-tip}

현재 경로에 해당하는 항목만 선택 상태로 표시하고 상위 그룹은 펼쳐 둡니다. 사이트 전체에서의 위치는 [브레드크럼](/components/breadcrumb)으로 보여 주세요.

## API

## SideNavigation

<ComponentApi name="SideNavigation" />
