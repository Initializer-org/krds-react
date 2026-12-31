---
title: 사이드 메뉴 Side Navigation 현재 경로 표시
description: 'React SideNavigation에서 현재 URL에 맞춰 active와 current를 설정하세요. 사이드 메뉴의 선택 스타일과 aria-current를 함께 갱신하는 TSX 예제를 제공합니다.'
---

# 사이드 메뉴 Side navigation

React 사이드 메뉴는 현재 경로를 각 링크의 `href`와 비교합니다. 일치하는 항목에는 `SideNavigation.Item`의 `active`와 `SideNavigation.Link`의 `current`를 함께 켜세요.

## 기본

`SideNavigation.Item`마다 `SideNavigation.Link`를 넣고 `href`를 해당 업무의 실제 경로로 지정합니다.

<div class="demo vp-raw"><ReactDemo name="SideNavigation" /></div>

<<< ./demos/SideNavigation.tsx

## 경로에 맞춰 현재 메뉴 표시 {#example}

예제의 `path`는 `/guide/login`입니다. `/guide/multi-step`으로 바꾸면 ‘단계별 신청’만 선택됩니다. 검색 조건이나 해시가 붙는 화면에서는 경로 부분(`pathname`)만 비교하세요.

<div class="demo vp-raw"><ReactDemo name="SideNavigationCurrent" /></div>

<<< ./demos/SideNavigationCurrent.tsx

## 현재 메뉴와 상위 메뉴를 어떻게 구분하나요? {#usage-tip}

현재 경로에 해당하는 항목만 선택 상태로 표시하고 상위 그룹은 펼쳐 둡니다. 사이트 전체에서의 위치는 [브레드크럼](/components/breadcrumb)으로 보여 주세요.

## React에서 현재 경로를 사이드 메뉴에 표시하려면? {#implementation}

같은 비교 결과를 `active`와 `current`에 전달합니다. `active`는 목록 항목에 선택 스타일을 적용하고 `current`는 링크에 `aria-current="page"`를 붙입니다. 메뉴 안에서 현재 링크가 하나인지 확인하세요.

## API

## SideNavigation

<ComponentApi name="SideNavigation" />
