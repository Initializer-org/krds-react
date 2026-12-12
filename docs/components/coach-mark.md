# 코치마크 Coach mark

`CoachMark`의 `isVisible`로 안내를 표시하고 `currentStep`과 `totalSteps`로 진행 위치를 알려 줍니다.

## 기본

현재 단계에 맞춰 `title`과 `description`을 함께 갱신합니다. 한 단계에는 지금 해야 할 행동 하나만 설명합니다.

<div class="demo vp-raw"><ReactDemo name="CoachMark" /></div>

<<< ./demos/CoachMark.tsx

## 안내가 끝난 뒤 같은 설명을 다시 보려면 어떻게 하나요? {#usage-tip}

‘사용법 다시 보기’ 버튼에서 첫 단계로 돌아가도록 연결하세요. 입력 중 자주 확인하는 조건은 해당 필드 옆 [도움말](/components/contextual-help)에도 제공합니다.

## API

## CoachMark

<ComponentApi name="CoachMark" />
