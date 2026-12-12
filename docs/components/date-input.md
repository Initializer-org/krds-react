# 날짜 입력 필드 Date input

`DateInput`에 `label`을 지정해 신청 날짜를 입력받고 달력만 따로 표시할 때는 `Calendar`를 사용합니다.

## 기본

날짜 항목이 여러 개라면 ‘희망 수령일’처럼 각각의 용도를 레이블에 적습니다. 달력에서 고른 뒤에도 어떤 날짜인지 구분할 수 있습니다.

<div class="demo vp-raw"><ReactDemo name="DateInput" /></div>

<<< ./demos/DateInput.tsx

## 달력

<div class="demo vp-raw"><ReactDemo name="Calendar" /></div>

<<< ./demos/Calendar.tsx

## 시작일이 종료일보다 늦으면 어떻게 처리하나요? {#usage-tip}

두 값이 유효한 날짜인지 먼저 확인한 뒤 순서를 비교하세요. 역순이면 입력한 값을 남겨 두고 [입력 필드](/components/input) 아래에 ‘종료일을 시작일 이후로 선택하세요’라고 안내합니다.

## React에서 달력 열림 상태와 날짜를 따로 관리하려면? {#implementation}

날짜는 `value`와 `onChange`에, 달력 표시 여부는 `isCalendarOpen`과 `onCalendarOpenChange`에 연결합니다. 달력을 닫을 때 입력한 날짜를 지우지 않습니다.

## API

## DateInput

<ComponentApi name="DateInput" />

## Calendar

<ComponentApi name="Calendar" />
