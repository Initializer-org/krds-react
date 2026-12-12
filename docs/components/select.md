# 셀렉트 Select

`Select`에 `label`과 `options`를 전달해 화면에 보이는 선택지와 제출할 값을 구분합니다.

## 기본

옵션의 `label`에는 ‘제출용’처럼 읽을 문구를, `value`에는 서버에 보낼 코드인 `submit` 등을 지정합니다.

<div class="demo vp-raw"><ReactDemo name="Select" /></div>

<<< ./demos/Select.tsx

## 상위 지역에 따라 하위 선택지 변경 {#example}

서울에서 종로구를 선택한 뒤 부산으로 바꾸세요. 이전 지역의 구가 남지 않도록 두 `Select`의 값을 각각 관리하고 하위 선택을 초기화합니다.

<div class="demo vp-raw"><ReactDemo name="DependentSelect" /></div>

<<< ./demos/DependentSelect.tsx

## 선택지가 두세 개뿐이어도 목록을 펼쳐야 하나요? {#usage-tip}

옵션이 적고 비교가 중요하다면 [라디오 버튼](/components/radio)으로 모두 표시합니다. 지역 목록처럼 항목이 많아 공간을 차지할 때 선택 상자를 씁니다.

## React에서 지역을 바꾸면 하위 선택도 초기화하려면? {#implementation}

상위 `Select`의 `onChange`에서 지역 코드를 저장하고 하위 `value`를 비웁니다. 새 지역에 맞는 `options`를 받은 뒤 선택을 허용하세요.

[실습에서 확인하기 — 다단계 신청서와 입력값 유지](/guide/multi-step)

## API

## Select

<ComponentApi name="Select" />
