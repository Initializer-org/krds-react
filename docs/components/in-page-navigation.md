# 콘텐츠 내 탐색 In-page navigation

`InPageNavigation`의 `items`에 섹션별 `href`와 `label`을 넣어 긴 안내문 안에서 이동하는 목차를 만듭니다.

## 기본

`title`은 목차의 용도를 나타내고 각 `label`은 본문 제목과 맞춥니다. 본문을 조건부로 숨길 때는 해당 항목도 함께 제외합니다.

<DemoFrame src="/frame/in-page-navigation/basic" title="콘텐츠 기본 예제" :height="620" :width="800" />

<<< ./demos/InPageNavigation.tsx

## 독립된 스크롤 영역에서 이동 {#example}

목차 항목을 누르면 아래의 신청서 영역만 스크롤됩니다. 키보드로 이동하면 목적지의 제목에 초점이 갑니다.

<DemoFrame src="/frame/in-page-navigation/example" title="독립된 스크롤 영역에서 이동" :height="620" :width="800" />

<<< ./demos/InPageNavigationPanel.tsx

## 목차를 눌러도 해당 섹션으로 이동하지 않는 이유는 무엇인가요? {#usage-tip}

목차의 `#process`와 본문 제목의 `id="process"`처럼 철자와 대소문자를 맞추고 중복 ID를 제거하세요. 페이지 간 이동에는 [사이드 메뉴](/components/side-navigation)를 사용합니다.

## React에서 본문만 별도로 스크롤된다면 어떻게 하나요? {#implementation}

스크롤 영역에 `ref`를 달고 같은 참조를 `scrollContainerRef`로 넘깁니다. 목차의 `href`와 일치하는 제목이 해당 영역 안에 있어야 합니다.

## API

## InPageNavigation

<ComponentApi name="InPageNavigation" />
