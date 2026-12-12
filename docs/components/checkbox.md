# 체크박스 Checkbox

`CheckboxGroup` 안에 `Checkbox`를 배치하면 사용자가 동의할 약관을 여러 개 선택할 수 있습니다.

## 기본

항목에 같은 `name`과 서로 다른 `value`를 지정하면 제출할 때 선택한 값들을 `FormData.getAll`로 읽을 수 있습니다.

<div class="demo vp-raw"><ReactDemo name="Checkbox" /></div>

<<< ./demos/Checkbox.tsx

## 체크박스 칩

<div class="demo vp-raw"><ReactDemo name="CheckboxChip" /></div>

<<< ./demos/CheckboxChip.tsx

## 동의 항목을 하나만 선택하게 하려면 어떻게 하나요? {#usage-tip}

여러 약관에 각각 동의할 때는 체크박스를 사용합니다. ‘동의함’과 ‘동의하지 않음’ 중 하나만 선택해야 하면 [라디오 버튼](/components/radio)으로 묶으세요.

## React에서 체크 상태를 직접 관리하려면? {#implementation}

`checked={agreed}`와 `onChange={e => setAgreed(e.target.checked)}`를 함께 전달합니다. `value`는 제출 값이고 선택 상태는 `checked`입니다.

[실습에서 확인하기 — 필수 동의 검사와 이전 단계 복귀](/guide/multi-step)

## API

## Checkbox

<ComponentApi name="Checkbox" />

## CheckboxGroup

<ComponentApi name="CheckboxGroup" />

## CheckboxChip

<ComponentApi name="CheckboxChip" />
