# 단계 표시기 Step indicator

`StepIndicator`에 `steps`로 신청 순서를 전달하고 `currentStep`으로 현재 진행 위치를 표시합니다.

## 기본

`steps`의 각 항목에 `step`으로 단계 번호 문구를, `title`로 ‘서류 검토’ 같은 작업 이름을 지정합니다.

<div class="demo vp-raw"><ReactDemo name="StepIndicator" /></div>

<<< ./demos/StepIndicator.tsx

## 이전 단계와 다음 단계로 이동 {#example}

이동 가능한 범위를 단계 배열로 계산하고 각 끝에서 해당 방향 버튼을 비활성화합니다.

<div class="demo vp-raw"><ReactDemo name="StepIndicatorControlled" /></div>

<<< ./demos/StepIndicatorControlled.tsx

## 입력 오류가 있어도 다음 단계로 옮겨야 하나요? {#usage-tip}

현재 단계에서 오류를 고칠 수 있게 하고 검증에 성공한 뒤에만 진행 위치를 바꾸세요. 처리 중에는 [스피너](/components/spinner)로 대기 상태를 알려 줍니다.

## React에서 단계 제목과 현재 위치를 어떻게 맞추나요? {#implementation}

`steps` 배열의 0부터 시작하는 인덱스를 `currentStep`에 전달합니다. 항목의 `step`은 ‘1단계’ 같은 표시 문구입니다.

[실습에서 확인하기 — 다단계 신청서와 입력값 유지](/guide/multi-step)

## API

## StepIndicator

<ComponentApi name="StepIndicator" />
