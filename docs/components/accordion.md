# 아코디언 Accordion

`Accordion`의 `defaultValue`에 항목 값을 배열로 넣으면 FAQ에서 처음 열어 둘 답변을 지정할 수 있습니다.

## 기본

각 `Accordion.Item`에 고유한 `value`를 주고 질문은 `Accordion.Header`, 답변은 `Accordion.Panel`에 넣습니다.

<div class="demo vp-raw"><ReactDemo name="Accordion" /></div>

<<< ./demos/Accordion.tsx

## 여러 답변 펼치고 한 번에 접기 {#example}

열린 질문을 배열로 관리합니다. 두 질문을 모두 열고 전체 접기를 누르면 배열이 비워집니다.

<div class="demo vp-raw"><ReactDemo name="AccordionMultiple" /></div>

<<< ./demos/AccordionMultiple.tsx

## 자주 묻는 질문을 처음부터 펼쳐 둬도 되나요? {#usage-tip}

신청 자격처럼 먼저 읽을 항목만 열어 두고 나머지는 제목만 보여 주세요. 보충 설명 하나만 접을 때는 [디스클로저](/components/disclosure)가 간단합니다.

## React에서 여러 답변을 동시에 열려면? {#implementation}

`allowMultiple`을 켜고 `value`에 열린 항목의 문자열 배열을 전달합니다. `onChange`가 반환한 배열 전체를 다음 상태로 저장하세요.

## API

## Accordion

<ComponentApi name="Accordion" />

## AccordionItem

<ComponentApi name="AccordionItem" />
