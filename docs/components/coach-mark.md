# 코치마크 Coach mark

`CoachMark`의 `isVisible`로 안내를 표시하고 `currentStep`과 `totalSteps`로 진행 위치를 알려 줍니다.

## 기본

현재 단계에 맞춰 `title`과 `description`을 함께 갱신합니다. 한 단계에는 지금 해야 할 행동 하나만 설명합니다.

<div class="demo vp-raw"><ReactDemo name="CoachMark" /></div>

<<< ./demos/CoachMark.tsx

## 안내 종료와 재시작 {#example}

마지막 단계에서 다음을 누르거나 도중에 그만보기를 누르면 안내가 닫힙니다. 다시 열 때는 첫 단계부터 시작합니다.

<div class="demo vp-raw"><ReactDemo name="CoachMarkTour" /></div>

<<< ./demos/CoachMarkTour.tsx

## 안내가 끝난 뒤 같은 설명을 다시 보려면 어떻게 하나요? {#usage-tip}

‘사용법 다시 보기’ 버튼에서 첫 단계로 돌아가도록 연결하세요. 입력 중 자주 확인하는 조건은 해당 필드 옆 [도움말](/components/contextual-help)에도 제공합니다.

## React에서 마지막 단계나 건너뛰기를 처리하려면? {#implementation}

`onNext`에서 마지막 단계인지 확인해 `isVisible`을 끄고 `onSkip`에도 같은 종료 함수를 전달합니다. 다시 시작할 때 `currentStep`을 초기화하세요.

## API

## CoachMark

<ComponentApi name="CoachMark" />
