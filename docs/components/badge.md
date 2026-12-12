# 배지 Badge

`Badge`의 자식으로 짧은 상태 문구를 전달하면 신청 내역에 접수 여부를 표시할 수 있습니다.

## 기본

목록을 그릴 때 각 항목의 상태 값을 `<Badge>{status}</Badge>`처럼 렌더링합니다.

<div class="demo vp-raw"><ReactDemo name="Badge" /></div>

<<< ./demos/Badge.tsx

## 읽지 않은 알림 수 표시 {#example}

모두 읽으면 숫자 배지를 숨깁니다. 배지가 사라진 뒤에도 상태 영역에서 읽음 여부를 알 수 있습니다.

<div class="demo vp-raw"><ReactDemo name="BadgeCount" /></div>

<<< ./demos/BadgeCount.tsx

## 처리 상태를 색만으로 구분해도 되나요? {#usage-tip}

색이 보이지 않아도 구분되도록 ‘접수’, ‘검토 중’, ‘반려’를 글자로 적으세요. [표](/components/table)에서는 상태 열에 배치하면 여러 건을 비교하기 쉽습니다.

## React에서 숫자 배지를 둥글게 표시하려면? {#implementation}

`<Badge rounded>{count}</Badge>`처럼 숫자를 자식으로 전달합니다. 개수가 0일 때 숨기려면 `count > 0`을 조건으로 렌더링합니다.

## API

## Badge

<ComponentApi name="Badge" />
