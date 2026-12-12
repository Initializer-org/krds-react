# 헤더 Header

`Header` 안에 `Header.Container`와 `Header.Branding`을 조합해 사이트 상단에 기관명과 주요 기능을 배치합니다.

## 기본

여러 페이지에서 같은 헤더를 쓴다면 라우트별 본문 밖의 공통 레이아웃에 배치합니다.

<DemoFrame src="/frame/header/basic" title="헤더 기본 예제" :height="480" :width="1024" />

<<< ./demos/Header.tsx

## 화면별 메뉴 위치 지정 {#example}

모바일 메뉴는 헤더 자체에, 데스크톱 메뉴와 모바일 열기 버튼은 각각 다른 컨테이너에 연결합니다.

<DemoFrame src="/frame/header/example" title="화면별 메뉴 위치 지정" :height="480" :width="1024" />

<<< ./demos/HeaderPortals.tsx

## 모든 화면에서 긴 메뉴를 거쳐야 하나요? {#usage-tip}

공통 헤더 앞에 [건너뛰기 링크](/components/skip-link)를 두면 키보드로 바로 본문에 갈 수 있습니다. 이동 대상은 각 페이지에 하나만 둡니다.

## React에서 메뉴가 다른 헤더 영역에 붙으면 무엇을 확인하나요? {#implementation}

`desktopMenuPortalId`와 `mobileMenuPortalId`가 서로 다른 대상 ID를 가리키는지 확인합니다. 같은 페이지에 헤더가 여러 개면 모바일 트리거 ID도 중복되지 않게 합니다.

## API

## Header

<ComponentApi name="Header" />
