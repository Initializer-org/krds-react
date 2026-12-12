# 화면 크기 조정 Resize

`Resize`로 화면 크기 선택 메뉴를 표시하고 `onChange`에서 선택한 배율을 받아 저장할 수 있습니다.

## 기본

기본 설정으로 쓸 때는 `<Resize />`만 배치합니다. 앱에서 배율을 직접 관리한다면 `value`와 `onChange`를 함께 연결합니다.

<DemoFrame src="/frame/resize/basic" title="화면 기본 예제" :height="480" />

<<< ./demos/Resize.tsx

## 화면 크기 설정 동기화 {#example}

드롭다운에서 배율을 바꾸면 선택한 크기가 아래에 표시됩니다. 메뉴 안의 초기화를 눌러 보통 크기로 되돌려 보세요.

<DemoFrame src="/frame/resize/example" title="화면 크기 설정 동기화" :height="480" />

<<< ./demos/ResizeControlled.tsx

## 화면을 확대했을 때 무엇을 확인해야 하나요? {#usage-tip}

최대 크기에서 [헤더](/components/header)의 메뉴가 잘리거나 하단 버튼이 본문을 가리지 않는지 확인합니다. 키보드로 기본 크기 복원도 가능해야 합니다.

## React에서 처음 표시할 배율을 정하려면? {#implementation}

`defaultValue="lg"`처럼 `ResizeScale` 값을 지정합니다. 외부 설정이 계속 바뀌는 경우에는 `value`와 `onChange`로 제어합니다.

## API

## Resize

<ComponentApi name="Resize" />
