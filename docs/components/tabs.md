# 탭 Tab

`TabTrigger`와 `TabPanel`에 같은 `value`를 지정해 탭 버튼과 표시할 내용을 연결합니다.

## 기본

`Tab`의 `defaultValue`를 첫 화면에 표시할 패널 값으로 정하고 `TabList` 안에 탭 버튼을 나란히 배치합니다.

<div class="demo vp-raw"><ReactDemo name="Tab" /></div>

<<< ./demos/Tab.tsx

## 외부 버튼에서 특정 탭 열기 {#example}

버튼과 탭 목록이 같은 선택 값을 변경합니다. 준비 서류를 확인한 뒤 탭 목록에서 다시 신청 방법으로 돌아갈 수 있습니다.

<div class="demo vp-raw"><ReactDemo name="TabControlled" /></div>

<<< ./demos/TabControlled.tsx

## 탭을 선택했는데 내용이 비어 있는 이유는 무엇인가요? {#usage-tip}

선택한 탭에 대응하는 패널이 실제로 렌더링되는지, 식별자가 정확히 일치하는지 확인하세요. 여러 내용을 동시에 펼쳐 보려면 [아코디언](/components/accordion)을 사용합니다.

## React에서 외부 버튼으로 탭을 바꾸려면? {#implementation}

`Tab`에 `value={active}`와 `onValueChange={setActive}`를 전달합니다. 외부 버튼은 `TabTrigger`에 지정한 값으로 `setActive`를 호출합니다.

## API

## Tab

<ComponentApi name="Tab" />

## TabList

<ComponentApi name="TabList" />

## TabTrigger

<ComponentApi name="TabTrigger" />

## TabPanel

<ComponentApi name="TabPanel" />
