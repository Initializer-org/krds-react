# 라디오 버튼 Radio button

`RadioGroup`에서 하나의 선택 값을 관리하고 `Radio`마다 고유한 `value`를 지정해 인증 수단을 구분합니다.

## 기본

`name`에 그룹 이름을 지정합니다. 첫 선택만 정할 때는 `defaultValue`를, 외부 상태에 따라 갱신할 때는 `value`와 `onChange`를 함께 사용합니다.

<div class="demo vp-raw"><ReactDemo name="Radio" /></div>

<<< ./demos/Radio.tsx

## 라디오 칩

<div class="demo vp-raw"><ReactDemo name="RadioChip" /></div>

<<< ./demos/RadioChip.tsx

## 인증 수단을 바꿔도 이전 선택이 남는 이유는 무엇인가요? {#usage-tip}

하나의 그룹에 같은 이름을 주고 각 항목에는 다른 값을 지정하세요. 여러 수단을 동시에 선택하도록 허용한다면 [체크박스](/components/checkbox)를 사용합니다.

[민원 신청서에서 본인확인 수단 선택과 입력 검증 연결하기](/guide/application)

## React에서 인증 수단을 바꾸면 이전 확인 결과도 지우려면? {#implementation}

`RadioGroup`의 `onChange`에서 선택한 문자열을 저장하고 이전 결과를 초기화합니다. 새 값은 `value`에 전달하세요.

[실습에서 확인하기 — 인증 수단 변경과 확인 결과 초기화](/guide/login)

## API

## Radio

<ComponentApi name="Radio" />

## RadioGroup

<ComponentApi name="RadioGroup" />

## RadioChip

<ComponentApi name="RadioChip" />
