# 아코디언 Accordion

`Accordion`의 `defaultValue`에 항목 값을 배열로 넣으면 FAQ에서 처음 열어 둘 답변을 지정할 수 있습니다.

## 기본

각 `Accordion.Item`에 고유한 `value`를 주고 질문은 `Accordion.Header`, 답변은 `Accordion.Panel`에 넣습니다.

<div class="demo vp-raw"><ReactDemo name="Accordion" /></div>

<<< ./demos/Accordion.tsx

## 자주 묻는 질문을 처음부터 펼쳐 둬도 되나요? {#usage-tip}

신청 자격처럼 먼저 읽을 항목만 열어 두고 나머지는 제목만 보여 주세요. 보충 설명 하나만 접을 때는 [디스클로저](/components/disclosure)가 간단합니다.

## API

## Accordion

<ComponentApi name="Accordion" />

## AccordionItem

<ComponentApi name="AccordionItem" />
