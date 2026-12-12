# 셀렉트 Select

`Select`에 `label`과 `options`를 전달해 화면에 보이는 선택지와 제출할 값을 구분합니다.

## 기본

옵션의 `label`에는 ‘제출용’처럼 읽을 문구를, `value`에는 서버에 보낼 코드인 `submit` 등을 지정합니다.

<div class="demo vp-raw"><ReactDemo name="Select" /></div>

<<< ./demos/Select.tsx

## 선택지가 두세 개뿐이어도 목록을 펼쳐야 하나요? {#usage-tip}

옵션이 적고 비교가 중요하다면 [라디오 버튼](/components/radio)으로 모두 표시합니다. 지역 목록처럼 항목이 많아 공간을 차지할 때 선택 상자를 씁니다.

## API

## Select

<ComponentApi name="Select" />
