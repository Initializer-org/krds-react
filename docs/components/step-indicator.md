# 단계 표시기 Step indicator

`StepIndicator`에 `steps`로 신청 순서를 전달하고 `currentStep`으로 현재 진행 위치를 표시합니다.

## 기본

`steps`의 각 항목에 `step`으로 단계 번호 문구를, `title`로 ‘서류 검토’ 같은 작업 이름을 지정합니다.

<div class="demo vp-raw"><ReactDemo name="StepIndicator" /></div>

<<< ./demos/StepIndicator.tsx

## 입력 오류가 있어도 다음 단계로 옮겨야 하나요? {#usage-tip}

현재 단계에서 오류를 고칠 수 있게 하고 검증에 성공한 뒤에만 진행 위치를 바꾸세요. 처리 중에는 [스피너](/components/spinner)로 대기 상태를 알려 줍니다.

## API

## StepIndicator

<ComponentApi name="StepIndicator" />
