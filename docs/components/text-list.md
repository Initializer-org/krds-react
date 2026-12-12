# 텍스트 목록 Text list

`TextList` 안에 준비 서류를 각각 `li`로 작성해 긴 문장을 항목별로 나눕니다.

## 기본

데이터 배열에서 목록을 만들 때는 항목마다 `li`를 반환하고 문서 ID처럼 변하지 않는 값을 `key`로 지정합니다.

<div class="demo vp-raw"><ReactDemo name="TextList" /></div>

<<< ./demos/TextList.tsx

## 신청 순서를 번호로 표시 {#example}

`ordered`는 순서가 있는 목록(`ol`)을 만듭니다. 각 항목의 `number`에는 화면에 표시할 번호를 넣습니다.

<div class="demo vp-raw"><ReactDemo name="TextListOrdered" /></div>

<<< ./demos/TextListOrdered.tsx

## 준비물과 신청 절차는 같은 목록으로 쓰나요? {#usage-tip}

순서가 없는 준비물은 글머리표로, 순서대로 따라야 하는 절차는 번호로 표시합니다. 사용자가 지금 어느 절차에 있는지도 보여 줘야 하면 [단계 표시기](/components/step-indicator)를 사용하세요.

## React에서 글머리를 숫자로 바꾸려면? {#implementation}

`TextList`에 `type="ordered"`를 지정하고 `TextListItem`의 `number`에 번호를 넣습니다. `decimal`은 원형 글머리표를 표시합니다.

## API

## TextList

<ComponentApi name="TextList" />
