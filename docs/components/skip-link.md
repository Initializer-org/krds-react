# 건너뛰기 링크 Skip link

`SkipLink`의 `targetId`를 본문 ID와 맞추면 키보드 사용자가 공통 메뉴를 건너뛸 수 있습니다.

## 기본

본문이 `<main id="main">`이면 `targetId="main"`으로 지정합니다. ID 앞에 `#`을 붙이지 않습니다.

<DemoFrame src="/frame/skip-link/basic" title="건너뛰기 기본 예제" :height="240" />

<<< ./demos/SkipLink.tsx

## 반복 메뉴를 건너뛰고 본문에 초점 두기 {#example}

예제 안에서 Tab 키로 건너뛰기 링크에 진입한 뒤 Enter 키를 누르세요. 본문에 `tabIndex={-1}`을 주면 일반 탭 순서에 추가하지 않고 초점을 옮길 수 있습니다.

<DemoFrame src="/frame/skip-link/example" title="반복 메뉴를 건너뛰고 본문에 초점 두기" :height="240" />

<<< ./demos/SkipLinkFocus.tsx

## 건너뛰기 링크를 눌러도 본문으로 가지 않으면 어떻게 하나요? {#usage-tip}

대상 ID가 실제 본문에 한 번만 있는지 확인하세요. 링크를 [헤더](/components/header) 앞에 두고 Tab과 Enter 키로 실행한 뒤 다음 초점이 본문에 오는지 점검합니다.

## React에서 targetId에 어떤 값을 전달하나요? {#implementation}

본문이 `<main id="content">`라면 `<SkipLink targetId="content">본문으로</SkipLink>`를 사용합니다. 대상은 라우트가 바뀌어도 존재해야 합니다.

## API

## SkipLink

<ComponentApi name="SkipLink" />
